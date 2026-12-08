// Generated from Cloudsmith's OpenAPI spec (https://api.cloudsmith.io/v1/swagger/?format=openapi,
// fetched 2026-12-08); cloudsmith-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

export type CloudsmithJsonValue =
	| null
	| boolean
	| number
	| string
	| CloudsmithJsonValue[]
	| { [key: string]: CloudsmithJsonValue | undefined };

export const CLOUDSMITH_OPERATION_IDS = [
	'analytics.listPackageLogs',
	'auditLog.listForRepo',
	'auditLog.listForWorkspace',
	'badges.getVersion',
	'broadcasts.createToken',
	'distros.get',
	'distros.list',
	'entitlements.create',
	'entitlements.delete',
	'entitlements.disable',
	'entitlements.enable',
	'entitlements.get',
	'entitlements.list',
	'entitlements.refresh',
	'entitlements.reset',
	'entitlements.sync',
	'entitlements.togglePrivateBroadcasts',
	'entitlements.update',
	'files.abort',
	'files.complete',
	'files.create',
	'files.getInfo',
	'files.validate',
	'formats.get',
	'formats.list',
	'metrics.entitlements.listForRepo',
	'metrics.entitlements.listForWorkspace',
	'metrics.packages.list',
	'namespaces.get',
	'namespaces.list',
	'oidc.exchangeToken',
	'orgs.apiKeyRules.create',
	'orgs.apiKeyRules.delete',
	'orgs.apiKeyRules.get',
	'orgs.apiKeyRules.list',
	'orgs.apiKeyRules.replace',
	'orgs.apiKeyRules.update',
	'orgs.customDomains.list',
	'orgs.delete',
	'orgs.denyPolicies.create',
	'orgs.denyPolicies.delete',
	'orgs.denyPolicies.get',
	'orgs.denyPolicies.list',
	'orgs.denyPolicies.replace',
	'orgs.denyPolicies.update',
	'orgs.get',
	'orgs.invites.create',
	'orgs.invites.delete',
	'orgs.invites.extend',
	'orgs.invites.list',
	'orgs.invites.resend',
	'orgs.invites.update',
	'orgs.licensePolicies.create',
	'orgs.licensePolicies.delete',
	'orgs.licensePolicies.get',
	'orgs.licensePolicies.list',
	'orgs.licensePolicies.replace',
	'orgs.licensePolicies.update',
	'orgs.licensePolicyEvaluations.create',
	'orgs.licensePolicyEvaluations.get',
	'orgs.licensePolicyEvaluations.list',
	'orgs.licensePolicyViolations.list',
	'orgs.list',
	'orgs.members.delete',
	'orgs.members.get',
	'orgs.members.list',
	'orgs.members.refresh',
	'orgs.members.remove',
	'orgs.members.update',
	'orgs.members.updateRole',
	'orgs.members.updateVisibility',
	'orgs.oidcDynamicMappings.get',
	'orgs.oidcDynamicMappings.list',
	'orgs.oidcProviders.create',
	'orgs.oidcProviders.delete',
	'orgs.oidcProviders.get',
	'orgs.oidcProviders.list',
	'orgs.oidcProviders.replace',
	'orgs.oidcProviders.update',
	'orgs.samlAuthentication.get',
	'orgs.samlAuthentication.update',
	'orgs.samlGroupSync.create',
	'orgs.samlGroupSync.delete',
	'orgs.samlGroupSync.disable',
	'orgs.samlGroupSync.enable',
	'orgs.samlGroupSync.getStatus',
	'orgs.samlGroupSync.list',
	'orgs.services.create',
	'orgs.services.delete',
	'orgs.services.get',
	'orgs.services.list',
	'orgs.services.refresh',
	'orgs.services.update',
	'orgs.teamMembers.add',
	'orgs.teamMembers.list',
	'orgs.teamMembers.replace',
	'orgs.teams.create',
	'orgs.teams.delete',
	'orgs.teams.get',
	'orgs.teams.list',
	'orgs.teams.update',
	'orgs.usageLimits.get',
	'orgs.usageLimits.update',
	'orgs.vulnerabilityPolicies.create',
	'orgs.vulnerabilityPolicies.delete',
	'orgs.vulnerabilityPolicies.get',
	'orgs.vulnerabilityPolicies.list',
	'orgs.vulnerabilityPolicies.replace',
	'orgs.vulnerabilityPolicies.update',
	'orgs.vulnerabilityPolicyEvaluations.create',
	'orgs.vulnerabilityPolicyEvaluations.get',
	'orgs.vulnerabilityPolicyEvaluations.list',
	'orgs.vulnerabilityPolicyViolations.list',
	'packageMetadata.create',
	'packageMetadata.delete',
	'packageMetadata.get',
	'packageMetadata.list',
	'packageMetadata.update',
	'packageMetadata.validate',
	'packages.bulkAction',
	'packages.copy',
	'packages.delete',
	'packages.get',
	'packages.getStatus',
	'packages.getVulnerabilityCounts',
	'packages.groups.list',
	'packages.list',
	'packages.listDependencies',
	'packages.listVulnerabilities',
	'packages.move',
	'packages.quarantine',
	'packages.resync',
	'packages.tag',
	'packages.updateLicense',
	'packages.upload.alpine',
	'packages.upload.cargo',
	'packages.upload.cocoapods',
	'packages.upload.composer',
	'packages.upload.conan',
	'packages.upload.conda',
	'packages.upload.cran',
	'packages.upload.dart',
	'packages.upload.deb',
	'packages.upload.docker',
	'packages.upload.generic',
	'packages.upload.go',
	'packages.upload.helm',
	'packages.upload.hex',
	'packages.upload.huggingface',
	'packages.upload.luarocks',
	'packages.upload.maven',
	'packages.upload.mcp',
	'packages.upload.nix',
	'packages.upload.npm',
	'packages.upload.nuget',
	'packages.upload.p2',
	'packages.upload.python',
	'packages.upload.raw',
	'packages.upload.rpm',
	'packages.upload.ruby',
	'packages.upload.skills',
	'packages.upload.swift',
	'packages.upload.terraform',
	'packages.upload.vagrant',
	'packages.validateUpload.alpine',
	'packages.validateUpload.cargo',
	'packages.validateUpload.cocoapods',
	'packages.validateUpload.composer',
	'packages.validateUpload.conan',
	'packages.validateUpload.conda',
	'packages.validateUpload.cran',
	'packages.validateUpload.dart',
	'packages.validateUpload.deb',
	'packages.validateUpload.docker',
	'packages.validateUpload.generic',
	'packages.validateUpload.go',
	'packages.validateUpload.helm',
	'packages.validateUpload.hex',
	'packages.validateUpload.huggingface',
	'packages.validateUpload.luarocks',
	'packages.validateUpload.maven',
	'packages.validateUpload.mcp',
	'packages.validateUpload.nix',
	'packages.validateUpload.npm',
	'packages.validateUpload.nuget',
	'packages.validateUpload.p2',
	'packages.validateUpload.python',
	'packages.validateUpload.raw',
	'packages.validateUpload.rpm',
	'packages.validateUpload.ruby',
	'packages.validateUpload.skills',
	'packages.validateUpload.swift',
	'packages.validateUpload.terraform',
	'packages.validateUpload.vagrant',
	'policies.actions.create',
	'policies.actions.delete',
	'policies.actions.get',
	'policies.actions.list',
	'policies.actions.replace',
	'policies.actions.update',
	'policies.create',
	'policies.decisionLogs.get',
	'policies.decisionLogs.list',
	'policies.delete',
	'policies.get',
	'policies.list',
	'policies.replace',
	'policies.simulate',
	'policies.update',
	'policies.validate',
	'quota.get',
	'quota.getHistory',
	'quota.getOpenSource',
	'quota.getOpenSourceHistory',
	'rateLimits.get',
	'recycleBin.action',
	'recycleBin.list',
	'repos.connected.create',
	'repos.connected.delete',
	'repos.connected.get',
	'repos.connected.list',
	'repos.connected.replace',
	'repos.connected.update',
	'repos.create',
	'repos.delete',
	'repos.ecdsaKey.get',
	'repos.ecdsaKey.regenerate',
	'repos.ecdsaKey.set',
	'repos.ed25519Key.get',
	'repos.ed25519Key.regenerate',
	'repos.ed25519Key.set',
	'repos.geoip.disable',
	'repos.geoip.enable',
	'repos.geoip.get',
	'repos.geoip.getStatus',
	'repos.geoip.replace',
	'repos.geoip.test',
	'repos.geoip.update',
	'repos.get',
	'repos.gpgKey.get',
	'repos.gpgKey.regenerate',
	'repos.gpgKey.set',
	'repos.list',
	'repos.listForWorkspace',
	'repos.privileges.list',
	'repos.privileges.replace',
	'repos.privileges.update',
	'repos.retention.get',
	'repos.retention.update',
	'repos.rsaKey.get',
	'repos.rsaKey.regenerate',
	'repos.rsaKey.set',
	'repos.transferRegion',
	'repos.update',
	'repos.x509EcdsaCertificate.get',
	'repos.x509RsaCertificate.get',
	'status.check',
	'storageRegions.get',
	'storageRegions.list',
	'upstreams.alpine.create',
	'upstreams.alpine.delete',
	'upstreams.alpine.get',
	'upstreams.alpine.list',
	'upstreams.alpine.replace',
	'upstreams.alpine.update',
	'upstreams.cargo.create',
	'upstreams.cargo.delete',
	'upstreams.cargo.get',
	'upstreams.cargo.list',
	'upstreams.cargo.replace',
	'upstreams.cargo.update',
	'upstreams.composer.create',
	'upstreams.composer.delete',
	'upstreams.composer.get',
	'upstreams.composer.list',
	'upstreams.composer.replace',
	'upstreams.composer.update',
	'upstreams.conda.create',
	'upstreams.conda.delete',
	'upstreams.conda.get',
	'upstreams.conda.list',
	'upstreams.conda.replace',
	'upstreams.conda.update',
	'upstreams.cran.create',
	'upstreams.cran.delete',
	'upstreams.cran.get',
	'upstreams.cran.list',
	'upstreams.cran.replace',
	'upstreams.cran.update',
	'upstreams.dart.create',
	'upstreams.dart.delete',
	'upstreams.dart.get',
	'upstreams.dart.list',
	'upstreams.dart.replace',
	'upstreams.dart.update',
	'upstreams.deb.create',
	'upstreams.deb.delete',
	'upstreams.deb.get',
	'upstreams.deb.list',
	'upstreams.deb.replace',
	'upstreams.deb.update',
	'upstreams.docker.create',
	'upstreams.docker.delete',
	'upstreams.docker.get',
	'upstreams.docker.list',
	'upstreams.docker.replace',
	'upstreams.docker.update',
	'upstreams.generic.create',
	'upstreams.generic.delete',
	'upstreams.generic.get',
	'upstreams.generic.list',
	'upstreams.generic.replace',
	'upstreams.generic.update',
	'upstreams.go.create',
	'upstreams.go.delete',
	'upstreams.go.get',
	'upstreams.go.list',
	'upstreams.go.replace',
	'upstreams.go.update',
	'upstreams.helm.create',
	'upstreams.helm.delete',
	'upstreams.helm.get',
	'upstreams.helm.list',
	'upstreams.helm.replace',
	'upstreams.helm.update',
	'upstreams.hex.create',
	'upstreams.hex.delete',
	'upstreams.hex.get',
	'upstreams.hex.list',
	'upstreams.hex.replace',
	'upstreams.hex.update',
	'upstreams.huggingface.create',
	'upstreams.huggingface.delete',
	'upstreams.huggingface.get',
	'upstreams.huggingface.list',
	'upstreams.huggingface.replace',
	'upstreams.huggingface.update',
	'upstreams.maven.create',
	'upstreams.maven.delete',
	'upstreams.maven.get',
	'upstreams.maven.list',
	'upstreams.maven.replace',
	'upstreams.maven.update',
	'upstreams.nix.create',
	'upstreams.nix.delete',
	'upstreams.nix.get',
	'upstreams.nix.list',
	'upstreams.nix.replace',
	'upstreams.nix.update',
	'upstreams.npm.create',
	'upstreams.npm.delete',
	'upstreams.npm.get',
	'upstreams.npm.list',
	'upstreams.npm.replace',
	'upstreams.npm.update',
	'upstreams.nuget.create',
	'upstreams.nuget.delete',
	'upstreams.nuget.get',
	'upstreams.nuget.list',
	'upstreams.nuget.replace',
	'upstreams.nuget.update',
	'upstreams.python.create',
	'upstreams.python.delete',
	'upstreams.python.get',
	'upstreams.python.list',
	'upstreams.python.replace',
	'upstreams.python.update',
	'upstreams.rpm.create',
	'upstreams.rpm.delete',
	'upstreams.rpm.get',
	'upstreams.rpm.list',
	'upstreams.rpm.replace',
	'upstreams.rpm.update',
	'upstreams.ruby.create',
	'upstreams.ruby.delete',
	'upstreams.ruby.get',
	'upstreams.ruby.list',
	'upstreams.ruby.replace',
	'upstreams.ruby.update',
	'upstreams.skills.create',
	'upstreams.skills.delete',
	'upstreams.skills.get',
	'upstreams.skills.list',
	'upstreams.skills.replace',
	'upstreams.skills.update',
	'upstreams.swift.create',
	'upstreams.swift.delete',
	'upstreams.swift.get',
	'upstreams.swift.list',
	'upstreams.swift.replace',
	'upstreams.swift.update',
	'user.apiKeys.create',
	'user.apiKeys.list',
	'user.apiKeys.refresh',
	'user.get',
	'users.getProfile',
	'vulnerablePackages.listForRepo',
	'vulnerablePackages.listForWorkspace',
	'webhooks.create',
	'webhooks.delete',
	'webhooks.get',
	'webhooks.list',
	'webhooks.update',
	'workspaces.listDomains',
] as const;

export type CloudsmithOperationId = (typeof CLOUDSMITH_OPERATION_IDS)[number];

/** The dynamic mappings of `mapping_claim` values to service accounts. Cannot be provided if `service_accounts` is also set. Note: This field and the dynamic mappings feature are still in early access. Breaking changes are possible as we receive feedback on this feature. */
export type CloudsmithDynamicMappingInput = {
	/** The OIDC token claim value that must be present in the token for it to successfully authenticate as the mapped `service_account`. Note: This field and the dynamic mappings feature are still in early access. Breaking changes are possible as we receive feedback on this feature. */
	claim_value: string;
	/** The service account associated with the provider setting and `claim_value` Note: This field and the dynamic mappings feature are still in early access. Breaking changes are possible as we receive feedback on this feature. */
	service_account: string;
};

export type CloudsmithOrganizationTeamInviteInput = {
	/** The role to be assigned to the invited user in the team. */
	role?: 'Manager' | 'Member';
	/** The team identifier (slug). */
	team: string;
};

/** The team members */
export type CloudsmithOrganizationTeamServiceMemberInput = {
	role: 'Manager' | 'Member';
	user: string;
	user_kind?: 'User' | 'Service';
};

/** * `AVAILABLE` - The package is available for download. * `DELETED` - The package is deleted. * `QUARANTINED` - The package is quarantined. * `HIDDEN` - The package is hidden. */
export type CloudsmithPackageStateEnumInput =
	| 'AVAILABLE'
	| 'DELETED'
	| 'QUARANTINED'
	| 'HIDDEN';

export type CloudsmithRepositoryGeoIpCidrInput = {
	/** The allowed CIDRs for this repository */
	allow: Array<string>;
	/** The denied CIDRs for this repository */
	deny: Array<string>;
};

export type CloudsmithRepositoryGeoIpCountryCodeInput = {
	/** The allowed country codes for this repository */
	allow: Array<string>;
	/** The denied country codes for this repository */
	deny: Array<string>;
};

export type CloudsmithRepositoryPrivilegeDictInput = {
	/** The level of privilege that the user or team should be granted to the specified repository. */
	privilege: 'Admin' | 'Write' | 'Read';
	/** The service identifier (slug). */
	service?: string;
	/** The team identifier (slug). */
	team?: string;
	/** The user identifier (slug). */
	user?: string;
};

export type CloudsmithServiceTeamsInput = {
	/** The team role associated with the service */
	role?: 'Manager' | 'Member';
	/** The teams associated with the service */
	slug: string;
};

export type CloudsmithSkillsUpstreamSelectionInput = {
	/** The skill's ClawHub slug. */
	name: string;
	/** The ClawHub owner handle that publishes the skill. */
	publisher: string;
	/** The exact semantic version of the release. */
	version: string;
};

export type CloudsmithWebhookTemplateInput = {
	event: string;
	template?: string | null;
} | null;

export type CloudsmithAddPackageTagsPolicyAction = {
	/** The order in which this action occurs relative to other actions for the same policy. */
	precedence?: number | null;
	/** The Action identifier. */
	slug_perm?: string | null;
	/** The date and time the policy was created. */
	created_at?: string | null;
	/** The date and time the policy was updated. */
	updated_at?: string | null;
	effect?: string | null;
	tags?: Array<string> | null;
};

export type CloudsmithAddPackageTagsPolicyActionTyped = {
	action_type?: string | null;
} & CloudsmithAddPackageTagsPolicyAction;

export type CloudsmithAllocatedLimit = {
	configured?: string | null;
	percentage_used?: string | null;
	plan_limit?: string | null;
	used?: string | null;
};

export type CloudsmithAllocatedLimitRaw = {
	configured?: number | null;
	percentage_used?: number | null;
	plan_limit?: number | null;
	used?: number | null;
};

export type CloudsmithAlpinePackageUpload = {
	architectures?: Array<CloudsmithArchitecture> | null;
	cdn_url?: string | null;
	checksum_md5?: string | null;
	checksum_sha1?: string | null;
	checksum_sha256?: string | null;
	checksum_sha512?: string | null;
	/** A checksum of all of the package's dependencies. */
	dependencies_checksum_md5?: string | null;
	dependencies_url?: string | null;
	/** A textual description of this package. */
	description?: string | null;
	display_name?: string | null;
	/** Where the package originated, for example: 'upstream' (proxied/cached from a configured upstream), 'connected_repository' (blended in from a connected target repository), or 'manual_upload' (uploaded directly to Cloudsmith). */
	display_source?: string | null;
	distro?: CloudsmithDistribution | null;
	distro_version?: CloudsmithDistributionVersion | null;
	downloads?: number | null;
	/** The epoch of the package version (if any). */
	epoch?: number | null;
	extension?: string | null;
	filename?: string | null;
	files?: Array<CloudsmithPackageFile> | null;
	format?: string | null;
	format_url?: string | null;
	/** Amount of storage that will be freed if this package is deleted */
	freeable_storage?: number | null;
	fully_qualified_name?: string | null;
	/** Unique and permanent identifier for the package. */
	identifier_perm?: string | null;
	/** Return a map of identifier field names and their values. */
	identifiers?: { [key: string]: string | null } | null;
	indexed?: boolean | null;
	is_cancellable?: boolean | null;
	is_copyable?: boolean | null;
	is_deleteable?: boolean | null;
	is_downloadable?: boolean | null;
	is_hidden?: boolean | null;
	is_moveable?: boolean | null;
	is_quarantinable?: boolean | null;
	is_quarantined?: boolean | null;
	is_resyncable?: boolean | null;
	/** Deprecated. Whether the package can be scanned for vulnerabilities. */
	is_security_scannable?: boolean | null;
	is_sync_awaiting?: boolean | null;
	is_sync_completed?: boolean | null;
	is_sync_failed?: boolean | null;
	is_sync_in_flight?: boolean | null;
	is_sync_in_progress?: boolean | null;
	/** The license of this package. */
	license?: string | null;
	/** The name of this package. */
	name?: string | null;
	namespace?: string | null;
	namespace_url?: string | null;
	num_files?: number | null;
	origin_repository?: string | null;
	origin_repository_url?: string | null;
	/** Whether the package's SPDX license is OSI-approved. */
	osi_approved?: boolean | null;
	/** The type of package contents. */
	package_type?: number | null;
	/** Whether or not the package has violated any policy. */
	policy_violated?: boolean | null;
	/** The raw license string. */
	raw_license?: string | null;
	/** The release of the package version (if any). */
	release?: string | null;
	/** The release notes for this package (if any). */
	release_notes?: string | null;
	repository?: string | null;
	repository_url?: string | null;
	/** Deprecated. The datetime the security scanning was completed. */
	security_scan_completed_at?: string | null;
	/** Deprecated. The datetime the security scanning was started. */
	security_scan_started_at?: string | null;
	/** Deprecated. The status of security scanning for the package. */
	security_scan_status?: string | null;
	/** Deprecated. The datetime the security scanning status was updated. */
	security_scan_status_updated_at?: string | null;
	self_html_url?: string | null;
	self_url?: string | null;
	self_webapp_url?: string | null;
	signature_url?: string | null;
	/** The calculated size of the package. */
	size?: number | null;
	/** The public unique identifier for the package. */
	slug?: string | null;
	slug_perm?: string | null;
	/** The SPDX license identifier for this package. */
	spdx_license?: string | null;
	/** The synchronisation (in progress) stage of the package. */
	stage?: number | null;
	stage_str?: string | null;
	/** The datetime the package stage was updated at. */
	stage_updated_at?: string | null;
	/** The synchronisation status of the package. */
	status?: number | null;
	/** A textual description for the synchronous status reason (if any */
	status_reason?: string | null;
	status_str?: string | null;
	/** The datetime the package status was updated at. */
	status_updated_at?: string | null;
	status_url?: string | null;
	/** Absolute store path for the package, including store hash and name. */
	store_path?: string | null;
	subtype?: string | null;
	/** A one-liner synopsis of this package. */
	summary?: string | null;
	/** The datetime the package sync was finished at. */
	sync_finished_at?: string | null;
	/** Synchronisation progress (from 0-100) */
	sync_progress?: number | null;
	tags_automatic?: CloudsmithTags | null;
	tags_immutable?: CloudsmithTags | null;
	/** All static tags on the package, grouped by context. Static tags are derived from the package's properties at request time and carry a 'context' (rather than a tag type). Includes format-specific badges and the package's architecture, subtype, and extension. */
	tags_static?: { [key: string]: Array<string> } | null;
	type_display?: string | null;
	/** The date this package was uploaded. */
	uploaded_at?: string | null;
	uploader?: string | null;
	uploader_url?: string | null;
	/** The raw version for this package. */
	version?: string | null;
	version_orig?: string | null;
	/** Deprecated. The URL of the package's vulnerability scan results. */
	vulnerability_scan_results_url?: string | null;
};

export type CloudsmithAlpineUpstream = {
	/** The authentication mode to use when accessing this upstream. */
	auth_mode?: string | null;
	/** Secret to provide with requests to upstream. */
	auth_secret?: string | null;
	/** Username to provide with requests to upstream. */
	auth_username?: string | null;
	/** Whether the upstream is available for use. */
	available?: boolean | null;
	/** Whether the upstream can be reindexed. */
	can_reindex?: boolean | null;
	/** The datetime the upstream source was created. */
	created_at?: string | null;
	disable_reason?: string | null;
	/** Human-readable explanation of why this upstream is disabled */
	disable_reason_text?: string | null;
	/** The key for extra header #1 to send to upstream. */
	extra_header_1?: string | null;
	/** The key for extra header #2 to send to upstream. */
	extra_header_2?: string | null;
	/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
	extra_value_1?: string | null;
	/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
	extra_value_2?: string | null;
	/** Whether the upstream has failed signature verification. */
	has_failed_signature_verification?: boolean | null;
	/** The number of packages available in this upstream source */
	index_package_count?: number | null;
	/** The current indexing status of this upstream source */
	index_status?: string | null;
	/** Whether or not this upstream is active and ready for requests. */
	is_active?: boolean | null;
	/** The last time this upstream source was indexed */
	last_indexed?: string | null;
	/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
	mode?: string | null;
	/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
	name?: string | null;
	/** When true, this upstream source is pending validation. */
	pending_validation?: boolean | null;
	/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
	priority?: number | null;
	/** A base64-encoded RSA public key in PEM format used to verify package signatures. */
	rsa_key_inline?: string | null;
	/** When provided, Cloudsmith will fetch and validate the RSA public key at this URL and use it to verify package signatures from this upstream. */
	rsa_key_url?: string | null;
	/** The RSA signature verification mode for this upstream. */
	rsa_verification?: string | null;
	/** The RSA signature verification status for this upstream. */
	rsa_verification_status?: string | null;
	slug_perm?: string | null;
	updated_at?: string | null;
	/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
	upstream_url?: string | null;
	/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
	verify_ssl?: boolean | null;
};

export type CloudsmithArchitecture = {
	description?: string | null;
	name?: string | null;
};

/** A package metadata entry. */
export type CloudsmithArtifactMetadataEntry = {
	/** The metadata payload as a JSON object. */
	content?: Record<string, CloudsmithJsonValue> | null;
	/** The content type describing the structure of the metadata payload. */
	content_type?: string | null;
	/** The identifier for the source of this metadata, for example 'upstream:npmjs'. */
	source_identity?: string | null;
	/** The unique slug identifying this metadata entry. */
	slug_perm?: string | null;
};

/** Serializer for GET list/retrieve on the effective metadata view. */
export type CloudsmithArtifactMetadataRead = {
	/** The unique slug identifying this metadata entry. */
	slug_perm?: string | null;
	/** The metadata payload as a JSON object. */
	content?: Record<string, CloudsmithJsonValue> | null;
	/** The content type describing the structure of the metadata payload. */
	content_type?: string | null;
	/** The classification assigned to this metadata entry. * `UNKNOWN` - Unknown * `INTRINSIC` - Intrinsic * `SECURITY` - Security * `PROVENANCE` - Provenance * `SBOM` - SBOM * `GENERIC` - Generic */
	classification?: CloudsmithClassificationEnum | null;
	/** The origin of this metadata entry, such as upstream, custom, or third party. * `UNKNOWN` - Unknown * `SYSTEM` - System * `UPSTREAM` - Upstream * `CUSTOM` - Custom * `THIRD_PARTY` - Third Party */
	source_kind?: CloudsmithSourceKindEnum | null;
	/** The identifier for the source that supplied this metadata. */
	source_identity?: string | null;
	/** Whether this entry is the canonical metadata record for its type. */
	is_canonical?: boolean | null;
	/** The backing table or source model for this metadata entry. */
	source_table?: string | null;
	/** When this metadata entry was created. */
	created_at?: string | null;
};

/** * `UNAVAILABLE` - Unavailable * `PARTIAL` - Partially complete * `COMPLETE` - Complete */
export type CloudsmithAvailabilityEnum = string;

export type CloudsmithBlockPackagePolicyAction = {
	/** The order in which this action occurs relative to other actions for the same policy. */
	precedence?: number | null;
	/** The Action identifier. */
	slug_perm?: string | null;
	/** The date and time the policy was created. */
	created_at?: string | null;
	/** The date and time the policy was updated. */
	updated_at?: string | null;
	effect?: string | null;
};

export type CloudsmithBlockPackagePolicyActionTyped = {
	action_type?: string | null;
} & CloudsmithBlockPackagePolicyAction;

export type CloudsmithBroadcastToken = {
	expires_at?: string | null;
	token?: string | null;
};

export type CloudsmithCargoPackageUpload = {
	architectures?: Array<CloudsmithArchitecture> | null;
	cdn_url?: string | null;
	checksum_md5?: string | null;
	checksum_sha1?: string | null;
	checksum_sha256?: string | null;
	checksum_sha512?: string | null;
	/** A checksum of all of the package's dependencies. */
	dependencies_checksum_md5?: string | null;
	dependencies_url?: string | null;
	/** A textual description of this package. */
	description?: string | null;
	display_name?: string | null;
	/** Where the package originated, for example: 'upstream' (proxied/cached from a configured upstream), 'connected_repository' (blended in from a connected target repository), or 'manual_upload' (uploaded directly to Cloudsmith). */
	display_source?: string | null;
	distro?: CloudsmithDistribution | null;
	distro_version?: CloudsmithDistributionVersion | null;
	downloads?: number | null;
	/** The epoch of the package version (if any). */
	epoch?: number | null;
	extension?: string | null;
	filename?: string | null;
	files?: Array<CloudsmithPackageFile> | null;
	format?: string | null;
	format_url?: string | null;
	/** Amount of storage that will be freed if this package is deleted */
	freeable_storage?: number | null;
	fully_qualified_name?: string | null;
	/** Unique and permanent identifier for the package. */
	identifier_perm?: string | null;
	/** Return a map of identifier field names and their values. */
	identifiers?: { [key: string]: string | null } | null;
	indexed?: boolean | null;
	is_cancellable?: boolean | null;
	is_copyable?: boolean | null;
	is_deleteable?: boolean | null;
	is_downloadable?: boolean | null;
	is_hidden?: boolean | null;
	is_moveable?: boolean | null;
	is_quarantinable?: boolean | null;
	is_quarantined?: boolean | null;
	is_resyncable?: boolean | null;
	/** Deprecated. Whether the package can be scanned for vulnerabilities. */
	is_security_scannable?: boolean | null;
	is_sync_awaiting?: boolean | null;
	is_sync_completed?: boolean | null;
	is_sync_failed?: boolean | null;
	is_sync_in_flight?: boolean | null;
	is_sync_in_progress?: boolean | null;
	/** The license of this package. */
	license?: string | null;
	/** The name of this package. */
	name?: string | null;
	namespace?: string | null;
	namespace_url?: string | null;
	num_files?: number | null;
	origin_repository?: string | null;
	origin_repository_url?: string | null;
	/** Whether the package's SPDX license is OSI-approved. */
	osi_approved?: boolean | null;
	/** The type of package contents. */
	package_type?: number | null;
	/** Whether or not the package has violated any policy. */
	policy_violated?: boolean | null;
	/** The raw license string. */
	raw_license?: string | null;
	/** The release of the package version (if any). */
	release?: string | null;
	/** The release notes for this package (if any). */
	release_notes?: string | null;
	repository?: string | null;
	repository_url?: string | null;
	/** Deprecated. The datetime the security scanning was completed. */
	security_scan_completed_at?: string | null;
	/** Deprecated. The datetime the security scanning was started. */
	security_scan_started_at?: string | null;
	/** Deprecated. The status of security scanning for the package. */
	security_scan_status?: string | null;
	/** Deprecated. The datetime the security scanning status was updated. */
	security_scan_status_updated_at?: string | null;
	self_html_url?: string | null;
	self_url?: string | null;
	self_webapp_url?: string | null;
	signature_url?: string | null;
	/** The calculated size of the package. */
	size?: number | null;
	/** The public unique identifier for the package. */
	slug?: string | null;
	slug_perm?: string | null;
	/** The SPDX license identifier for this package. */
	spdx_license?: string | null;
	/** The synchronisation (in progress) stage of the package. */
	stage?: number | null;
	stage_str?: string | null;
	/** The datetime the package stage was updated at. */
	stage_updated_at?: string | null;
	/** The synchronisation status of the package. */
	status?: number | null;
	/** A textual description for the synchronous status reason (if any */
	status_reason?: string | null;
	status_str?: string | null;
	/** The datetime the package status was updated at. */
	status_updated_at?: string | null;
	status_url?: string | null;
	/** Absolute store path for the package, including store hash and name. */
	store_path?: string | null;
	subtype?: string | null;
	/** A one-liner synopsis of this package. */
	summary?: string | null;
	/** The datetime the package sync was finished at. */
	sync_finished_at?: string | null;
	/** Synchronisation progress (from 0-100) */
	sync_progress?: number | null;
	tags_automatic?: CloudsmithTags | null;
	tags_immutable?: CloudsmithTags | null;
	/** All static tags on the package, grouped by context. Static tags are derived from the package's properties at request time and carry a 'context' (rather than a tag type). Includes format-specific badges and the package's architecture, subtype, and extension. */
	tags_static?: { [key: string]: Array<string> } | null;
	type_display?: string | null;
	/** The date this package was uploaded. */
	uploaded_at?: string | null;
	uploader?: string | null;
	uploader_url?: string | null;
	/** The raw version for this package. */
	version?: string | null;
	version_orig?: string | null;
	/** Deprecated. The URL of the package's vulnerability scan results. */
	vulnerability_scan_results_url?: string | null;
};

export type CloudsmithCargoUpstream = {
	/** The authentication mode to use when accessing this upstream. */
	auth_mode?: string | null;
	/** Secret to provide with requests to upstream. */
	auth_secret?: string | null;
	/** Username to provide with requests to upstream. */
	auth_username?: string | null;
	/** Whether the upstream is available for use. */
	available?: boolean | null;
	/** Whether the upstream can be reindexed. */
	can_reindex?: boolean | null;
	/** The datetime the upstream source was created. */
	created_at?: string | null;
	disable_reason?: string | null;
	/** Human-readable explanation of why this upstream is disabled */
	disable_reason_text?: string | null;
	/** The key for extra header #1 to send to upstream. */
	extra_header_1?: string | null;
	/** The key for extra header #2 to send to upstream. */
	extra_header_2?: string | null;
	/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
	extra_value_1?: string | null;
	/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
	extra_value_2?: string | null;
	/** Whether the upstream has failed signature verification. */
	has_failed_signature_verification?: boolean | null;
	/** The number of packages available in this upstream source */
	index_package_count?: number | null;
	/** The current indexing status of this upstream source */
	index_status?: string | null;
	/** Whether or not this upstream is active and ready for requests. */
	is_active?: boolean | null;
	/** The last time this upstream source was indexed */
	last_indexed?: string | null;
	/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
	mode?: string | null;
	/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
	name?: string | null;
	/** When true, this upstream source is pending validation. */
	pending_validation?: boolean | null;
	/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
	priority?: number | null;
	slug_perm?: string | null;
	updated_at?: string | null;
	/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
	upstream_url?: string | null;
	/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
	verify_ssl?: boolean | null;
};

/** * `UNKNOWN` - Unknown * `INTRINSIC` - Intrinsic * `SECURITY` - Security * `PROVENANCE` - Provenance * `SBOM` - SBOM * `GENERIC` - Generic */
export type CloudsmithClassificationEnum = string;

export type CloudsmithCocoapodsPackageUpload = {
	architectures?: Array<CloudsmithArchitecture> | null;
	cdn_url?: string | null;
	checksum_md5?: string | null;
	checksum_sha1?: string | null;
	checksum_sha256?: string | null;
	checksum_sha512?: string | null;
	/** A checksum of all of the package's dependencies. */
	dependencies_checksum_md5?: string | null;
	dependencies_url?: string | null;
	/** A textual description of this package. */
	description?: string | null;
	display_name?: string | null;
	/** Where the package originated, for example: 'upstream' (proxied/cached from a configured upstream), 'connected_repository' (blended in from a connected target repository), or 'manual_upload' (uploaded directly to Cloudsmith). */
	display_source?: string | null;
	distro?: CloudsmithDistribution | null;
	distro_version?: CloudsmithDistributionVersion | null;
	downloads?: number | null;
	/** The epoch of the package version (if any). */
	epoch?: number | null;
	extension?: string | null;
	filename?: string | null;
	files?: Array<CloudsmithPackageFile> | null;
	format?: string | null;
	format_url?: string | null;
	/** Amount of storage that will be freed if this package is deleted */
	freeable_storage?: number | null;
	fully_qualified_name?: string | null;
	/** Unique and permanent identifier for the package. */
	identifier_perm?: string | null;
	/** Return a map of identifier field names and their values. */
	identifiers?: { [key: string]: string | null } | null;
	indexed?: boolean | null;
	is_cancellable?: boolean | null;
	is_copyable?: boolean | null;
	is_deleteable?: boolean | null;
	is_downloadable?: boolean | null;
	is_hidden?: boolean | null;
	is_moveable?: boolean | null;
	is_quarantinable?: boolean | null;
	is_quarantined?: boolean | null;
	is_resyncable?: boolean | null;
	/** Deprecated. Whether the package can be scanned for vulnerabilities. */
	is_security_scannable?: boolean | null;
	is_sync_awaiting?: boolean | null;
	is_sync_completed?: boolean | null;
	is_sync_failed?: boolean | null;
	is_sync_in_flight?: boolean | null;
	is_sync_in_progress?: boolean | null;
	/** The license of this package. */
	license?: string | null;
	/** The name of this package. */
	name?: string | null;
	namespace?: string | null;
	namespace_url?: string | null;
	num_files?: number | null;
	origin_repository?: string | null;
	origin_repository_url?: string | null;
	/** Whether the package's SPDX license is OSI-approved. */
	osi_approved?: boolean | null;
	/** The type of package contents. */
	package_type?: number | null;
	/** Whether or not the package has violated any policy. */
	policy_violated?: boolean | null;
	/** The raw license string. */
	raw_license?: string | null;
	/** The release of the package version (if any). */
	release?: string | null;
	/** The release notes for this package (if any). */
	release_notes?: string | null;
	repository?: string | null;
	repository_url?: string | null;
	/** Deprecated. The datetime the security scanning was completed. */
	security_scan_completed_at?: string | null;
	/** Deprecated. The datetime the security scanning was started. */
	security_scan_started_at?: string | null;
	/** Deprecated. The status of security scanning for the package. */
	security_scan_status?: string | null;
	/** Deprecated. The datetime the security scanning status was updated. */
	security_scan_status_updated_at?: string | null;
	self_html_url?: string | null;
	self_url?: string | null;
	self_webapp_url?: string | null;
	signature_url?: string | null;
	/** The calculated size of the package. */
	size?: number | null;
	/** The public unique identifier for the package. */
	slug?: string | null;
	slug_perm?: string | null;
	/** The SPDX license identifier for this package. */
	spdx_license?: string | null;
	/** The synchronisation (in progress) stage of the package. */
	stage?: number | null;
	stage_str?: string | null;
	/** The datetime the package stage was updated at. */
	stage_updated_at?: string | null;
	/** The synchronisation status of the package. */
	status?: number | null;
	/** A textual description for the synchronous status reason (if any */
	status_reason?: string | null;
	status_str?: string | null;
	/** The datetime the package status was updated at. */
	status_updated_at?: string | null;
	status_url?: string | null;
	/** Absolute store path for the package, including store hash and name. */
	store_path?: string | null;
	subtype?: string | null;
	/** A one-liner synopsis of this package. */
	summary?: string | null;
	/** The datetime the package sync was finished at. */
	sync_finished_at?: string | null;
	/** Synchronisation progress (from 0-100) */
	sync_progress?: number | null;
	tags_automatic?: CloudsmithTags | null;
	tags_immutable?: CloudsmithTags | null;
	/** All static tags on the package, grouped by context. Static tags are derived from the package's properties at request time and carry a 'context' (rather than a tag type). Includes format-specific badges and the package's architecture, subtype, and extension. */
	tags_static?: { [key: string]: Array<string> } | null;
	type_display?: string | null;
	/** The date this package was uploaded. */
	uploaded_at?: string | null;
	uploader?: string | null;
	uploader_url?: string | null;
	/** The raw version for this package. */
	version?: string | null;
	version_orig?: string | null;
	/** Deprecated. The URL of the package's vulnerability scan results. */
	vulnerability_scan_results_url?: string | null;
};

export type CloudsmithCommonBandwidthMetrics = {
	average?: CloudsmithCommonBandwidthMetricsValue | null;
	highest?: CloudsmithCommonBandwidthMetricsValue | null;
	lowest?: CloudsmithCommonBandwidthMetricsValue | null;
	total?: CloudsmithCommonBandwidthMetricsValue | null;
};

/** Average bandwidth usage in the specified period, e.g. a day */
export type CloudsmithCommonBandwidthMetricsValue = {
	/** Bandwidth usage value */
	display?: string | null;
	/** Unit of measurement e.g. bytes */
	units?: string | null;
	/** Human readable version of display value */
	value?: number | null;
};

export type CloudsmithCommonDownloadsMetrics = {
	average?: CloudsmithCommonDownloadsMetricsValue | null;
	highest?: CloudsmithCommonDownloadsMetricsValue | null;
	lowest?: CloudsmithCommonDownloadsMetricsValue | null;
	total?: CloudsmithCommonDownloadsMetricsValue | null;
};

export type CloudsmithCommonDownloadsMetricsValue = {
	value?: number | null;
};

export type CloudsmithCommonMetrics = {
	/** Number of packages with at least 1 download */
	active?: number | null;
	bandwidth?: CloudsmithCommonBandwidthMetrics | null;
	downloads?: CloudsmithCommonDownloadsMetrics | null;
	/** Packages with zero downloads */
	inactive?: number | null;
	/** Total number of packages in repo */
	total?: number | null;
};

export type CloudsmithComposerPackageUpload = {
	architectures?: Array<CloudsmithArchitecture> | null;
	cdn_url?: string | null;
	checksum_md5?: string | null;
	checksum_sha1?: string | null;
	checksum_sha256?: string | null;
	checksum_sha512?: string | null;
	/** A checksum of all of the package's dependencies. */
	dependencies_checksum_md5?: string | null;
	dependencies_url?: string | null;
	/** A textual description of this package. */
	description?: string | null;
	display_name?: string | null;
	/** Where the package originated, for example: 'upstream' (proxied/cached from a configured upstream), 'connected_repository' (blended in from a connected target repository), or 'manual_upload' (uploaded directly to Cloudsmith). */
	display_source?: string | null;
	distro?: CloudsmithDistribution | null;
	distro_version?: CloudsmithDistributionVersion | null;
	downloads?: number | null;
	/** The epoch of the package version (if any). */
	epoch?: number | null;
	extension?: string | null;
	filename?: string | null;
	files?: Array<CloudsmithPackageFile> | null;
	format?: string | null;
	format_url?: string | null;
	/** Amount of storage that will be freed if this package is deleted */
	freeable_storage?: number | null;
	fully_qualified_name?: string | null;
	/** Unique and permanent identifier for the package. */
	identifier_perm?: string | null;
	/** Return a map of identifier field names and their values. */
	identifiers?: { [key: string]: string | null } | null;
	indexed?: boolean | null;
	is_cancellable?: boolean | null;
	is_copyable?: boolean | null;
	is_deleteable?: boolean | null;
	is_downloadable?: boolean | null;
	is_hidden?: boolean | null;
	is_moveable?: boolean | null;
	is_quarantinable?: boolean | null;
	is_quarantined?: boolean | null;
	is_resyncable?: boolean | null;
	/** Deprecated. Whether the package can be scanned for vulnerabilities. */
	is_security_scannable?: boolean | null;
	is_sync_awaiting?: boolean | null;
	is_sync_completed?: boolean | null;
	is_sync_failed?: boolean | null;
	is_sync_in_flight?: boolean | null;
	is_sync_in_progress?: boolean | null;
	/** The license of this package. */
	license?: string | null;
	/** The name of this package. */
	name?: string | null;
	namespace?: string | null;
	namespace_url?: string | null;
	num_files?: number | null;
	origin_repository?: string | null;
	origin_repository_url?: string | null;
	/** Whether the package's SPDX license is OSI-approved. */
	osi_approved?: boolean | null;
	/** The type of package contents. */
	package_type?: number | null;
	/** Whether or not the package has violated any policy. */
	policy_violated?: boolean | null;
	/** The raw license string. */
	raw_license?: string | null;
	/** The release of the package version (if any). */
	release?: string | null;
	/** The release notes for this package (if any). */
	release_notes?: string | null;
	repository?: string | null;
	repository_url?: string | null;
	/** Deprecated. The datetime the security scanning was completed. */
	security_scan_completed_at?: string | null;
	/** Deprecated. The datetime the security scanning was started. */
	security_scan_started_at?: string | null;
	/** Deprecated. The status of security scanning for the package. */
	security_scan_status?: string | null;
	/** Deprecated. The datetime the security scanning status was updated. */
	security_scan_status_updated_at?: string | null;
	self_html_url?: string | null;
	self_url?: string | null;
	self_webapp_url?: string | null;
	signature_url?: string | null;
	/** The calculated size of the package. */
	size?: number | null;
	/** The public unique identifier for the package. */
	slug?: string | null;
	slug_perm?: string | null;
	/** The SPDX license identifier for this package. */
	spdx_license?: string | null;
	/** The synchronisation (in progress) stage of the package. */
	stage?: number | null;
	stage_str?: string | null;
	/** The datetime the package stage was updated at. */
	stage_updated_at?: string | null;
	/** The synchronisation status of the package. */
	status?: number | null;
	/** A textual description for the synchronous status reason (if any */
	status_reason?: string | null;
	status_str?: string | null;
	/** The datetime the package status was updated at. */
	status_updated_at?: string | null;
	status_url?: string | null;
	/** Absolute store path for the package, including store hash and name. */
	store_path?: string | null;
	subtype?: string | null;
	/** A one-liner synopsis of this package. */
	summary?: string | null;
	/** The datetime the package sync was finished at. */
	sync_finished_at?: string | null;
	/** Synchronisation progress (from 0-100) */
	sync_progress?: number | null;
	tags_automatic?: CloudsmithTags | null;
	tags_immutable?: CloudsmithTags | null;
	/** All static tags on the package, grouped by context. Static tags are derived from the package's properties at request time and carry a 'context' (rather than a tag type). Includes format-specific badges and the package's architecture, subtype, and extension. */
	tags_static?: { [key: string]: Array<string> } | null;
	type_display?: string | null;
	/** The date this package was uploaded. */
	uploaded_at?: string | null;
	uploader?: string | null;
	uploader_url?: string | null;
	/** The raw version for this package. */
	version?: string | null;
	version_orig?: string | null;
	/** Deprecated. The URL of the package's vulnerability scan results. */
	vulnerability_scan_results_url?: string | null;
};

export type CloudsmithComposerUpstream = {
	/** The authentication mode to use when accessing this upstream. */
	auth_mode?: string | null;
	/** Secret to provide with requests to upstream. */
	auth_secret?: string | null;
	/** Username to provide with requests to upstream. */
	auth_username?: string | null;
	/** Whether the upstream is available for use. */
	available?: boolean | null;
	/** Whether the upstream can be reindexed. */
	can_reindex?: boolean | null;
	/** The datetime the upstream source was created. */
	created_at?: string | null;
	disable_reason?: string | null;
	/** Human-readable explanation of why this upstream is disabled */
	disable_reason_text?: string | null;
	/** The key for extra header #1 to send to upstream. */
	extra_header_1?: string | null;
	/** The key for extra header #2 to send to upstream. */
	extra_header_2?: string | null;
	/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
	extra_value_1?: string | null;
	/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
	extra_value_2?: string | null;
	/** Whether the upstream has failed signature verification. */
	has_failed_signature_verification?: boolean | null;
	/** The number of packages available in this upstream source */
	index_package_count?: number | null;
	/** The current indexing status of this upstream source */
	index_status?: string | null;
	/** Whether or not this upstream is active and ready for requests. */
	is_active?: boolean | null;
	/** The last time this upstream source was indexed */
	last_indexed?: string | null;
	/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
	mode?: string | null;
	/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
	name?: string | null;
	/** When true, this upstream source is pending validation. */
	pending_validation?: boolean | null;
	/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
	priority?: number | null;
	slug_perm?: string | null;
	updated_at?: string | null;
	/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
	upstream_url?: string | null;
	/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
	verify_ssl?: boolean | null;
};

export type CloudsmithConanPackageUpload = {
	architectures?: Array<CloudsmithArchitecture> | null;
	cdn_url?: string | null;
	checksum_md5?: string | null;
	checksum_sha1?: string | null;
	checksum_sha256?: string | null;
	checksum_sha512?: string | null;
	/** Conan channel. */
	conan_channel?: string | null;
	/** Conan prefix (User). */
	conan_prefix?: string | null;
	/** A checksum of all of the package's dependencies. */
	dependencies_checksum_md5?: string | null;
	dependencies_url?: string | null;
	/** A textual description of this package. */
	description?: string | null;
	display_name?: string | null;
	/** Where the package originated, for example: 'upstream' (proxied/cached from a configured upstream), 'connected_repository' (blended in from a connected target repository), or 'manual_upload' (uploaded directly to Cloudsmith). */
	display_source?: string | null;
	distro?: CloudsmithDistribution | null;
	distro_version?: CloudsmithDistributionVersion | null;
	downloads?: number | null;
	/** The epoch of the package version (if any). */
	epoch?: number | null;
	extension?: string | null;
	filename?: string | null;
	files?: Array<CloudsmithPackageFile> | null;
	format?: string | null;
	format_url?: string | null;
	/** Amount of storage that will be freed if this package is deleted */
	freeable_storage?: number | null;
	fully_qualified_name?: string | null;
	/** Unique and permanent identifier for the package. */
	identifier_perm?: string | null;
	/** Return a map of identifier field names and their values. */
	identifiers?: { [key: string]: string | null } | null;
	indexed?: boolean | null;
	is_cancellable?: boolean | null;
	is_copyable?: boolean | null;
	is_deleteable?: boolean | null;
	is_downloadable?: boolean | null;
	is_hidden?: boolean | null;
	is_moveable?: boolean | null;
	is_quarantinable?: boolean | null;
	is_quarantined?: boolean | null;
	is_resyncable?: boolean | null;
	/** Deprecated. Whether the package can be scanned for vulnerabilities. */
	is_security_scannable?: boolean | null;
	is_sync_awaiting?: boolean | null;
	is_sync_completed?: boolean | null;
	is_sync_failed?: boolean | null;
	is_sync_in_flight?: boolean | null;
	is_sync_in_progress?: boolean | null;
	/** The license of this package. */
	license?: string | null;
	/** The name of this package. */
	name?: string | null;
	namespace?: string | null;
	namespace_url?: string | null;
	num_files?: number | null;
	origin_repository?: string | null;
	origin_repository_url?: string | null;
	/** Whether the package's SPDX license is OSI-approved. */
	osi_approved?: boolean | null;
	/** The type of package contents. */
	package_type?: number | null;
	/** Whether or not the package has violated any policy. */
	policy_violated?: boolean | null;
	/** The raw license string. */
	raw_license?: string | null;
	/** The release of the package version (if any). */
	release?: string | null;
	/** The release notes for this package (if any). */
	release_notes?: string | null;
	repository?: string | null;
	repository_url?: string | null;
	/** Deprecated. The datetime the security scanning was completed. */
	security_scan_completed_at?: string | null;
	/** Deprecated. The datetime the security scanning was started. */
	security_scan_started_at?: string | null;
	/** Deprecated. The status of security scanning for the package. */
	security_scan_status?: string | null;
	/** Deprecated. The datetime the security scanning status was updated. */
	security_scan_status_updated_at?: string | null;
	self_html_url?: string | null;
	self_url?: string | null;
	self_webapp_url?: string | null;
	signature_url?: string | null;
	/** The calculated size of the package. */
	size?: number | null;
	/** The public unique identifier for the package. */
	slug?: string | null;
	slug_perm?: string | null;
	/** The SPDX license identifier for this package. */
	spdx_license?: string | null;
	/** The synchronisation (in progress) stage of the package. */
	stage?: number | null;
	stage_str?: string | null;
	/** The datetime the package stage was updated at. */
	stage_updated_at?: string | null;
	/** The synchronisation status of the package. */
	status?: number | null;
	/** A textual description for the synchronous status reason (if any */
	status_reason?: string | null;
	status_str?: string | null;
	/** The datetime the package status was updated at. */
	status_updated_at?: string | null;
	status_url?: string | null;
	/** Absolute store path for the package, including store hash and name. */
	store_path?: string | null;
	subtype?: string | null;
	/** A one-liner synopsis of this package. */
	summary?: string | null;
	/** The datetime the package sync was finished at. */
	sync_finished_at?: string | null;
	/** Synchronisation progress (from 0-100) */
	sync_progress?: number | null;
	tags_automatic?: CloudsmithTags | null;
	tags_immutable?: CloudsmithTags | null;
	/** All static tags on the package, grouped by context. Static tags are derived from the package's properties at request time and carry a 'context' (rather than a tag type). Includes format-specific badges and the package's architecture, subtype, and extension. */
	tags_static?: { [key: string]: Array<string> } | null;
	type_display?: string | null;
	/** The date this package was uploaded. */
	uploaded_at?: string | null;
	uploader?: string | null;
	uploader_url?: string | null;
	/** The raw version for this package. */
	version?: string | null;
	version_orig?: string | null;
	/** Deprecated. The URL of the package's vulnerability scan results. */
	vulnerability_scan_results_url?: string | null;
};

export type CloudsmithCondaPackageUpload = {
	architectures?: Array<CloudsmithArchitecture> | null;
	cdn_url?: string | null;
	checksum_md5?: string | null;
	checksum_sha1?: string | null;
	checksum_sha256?: string | null;
	checksum_sha512?: string | null;
	/** A checksum of all of the package's dependencies. */
	dependencies_checksum_md5?: string | null;
	dependencies_url?: string | null;
	/** A textual description of this package. */
	description?: string | null;
	display_name?: string | null;
	/** Where the package originated, for example: 'upstream' (proxied/cached from a configured upstream), 'connected_repository' (blended in from a connected target repository), or 'manual_upload' (uploaded directly to Cloudsmith). */
	display_source?: string | null;
	distro?: CloudsmithDistribution | null;
	distro_version?: CloudsmithDistributionVersion | null;
	downloads?: number | null;
	/** The epoch of the package version (if any). */
	epoch?: number | null;
	extension?: string | null;
	filename?: string | null;
	files?: Array<CloudsmithPackageFile> | null;
	format?: string | null;
	format_url?: string | null;
	/** Amount of storage that will be freed if this package is deleted */
	freeable_storage?: number | null;
	fully_qualified_name?: string | null;
	/** Unique and permanent identifier for the package. */
	identifier_perm?: string | null;
	/** Return a map of identifier field names and their values. */
	identifiers?: { [key: string]: string | null } | null;
	indexed?: boolean | null;
	is_cancellable?: boolean | null;
	is_copyable?: boolean | null;
	is_deleteable?: boolean | null;
	is_downloadable?: boolean | null;
	is_hidden?: boolean | null;
	is_moveable?: boolean | null;
	is_quarantinable?: boolean | null;
	is_quarantined?: boolean | null;
	is_resyncable?: boolean | null;
	/** Deprecated. Whether the package can be scanned for vulnerabilities. */
	is_security_scannable?: boolean | null;
	is_sync_awaiting?: boolean | null;
	is_sync_completed?: boolean | null;
	is_sync_failed?: boolean | null;
	is_sync_in_flight?: boolean | null;
	is_sync_in_progress?: boolean | null;
	/** The license of this package. */
	license?: string | null;
	/** The name of this package. */
	name?: string | null;
	namespace?: string | null;
	namespace_url?: string | null;
	num_files?: number | null;
	origin_repository?: string | null;
	origin_repository_url?: string | null;
	/** Whether the package's SPDX license is OSI-approved. */
	osi_approved?: boolean | null;
	/** The type of package contents. */
	package_type?: number | null;
	/** Whether or not the package has violated any policy. */
	policy_violated?: boolean | null;
	/** The raw license string. */
	raw_license?: string | null;
	/** The release of the package version (if any). */
	release?: string | null;
	/** The release notes for this package (if any). */
	release_notes?: string | null;
	repository?: string | null;
	repository_url?: string | null;
	/** Deprecated. The datetime the security scanning was completed. */
	security_scan_completed_at?: string | null;
	/** Deprecated. The datetime the security scanning was started. */
	security_scan_started_at?: string | null;
	/** Deprecated. The status of security scanning for the package. */
	security_scan_status?: string | null;
	/** Deprecated. The datetime the security scanning status was updated. */
	security_scan_status_updated_at?: string | null;
	self_html_url?: string | null;
	self_url?: string | null;
	self_webapp_url?: string | null;
	signature_url?: string | null;
	/** The calculated size of the package. */
	size?: number | null;
	/** The public unique identifier for the package. */
	slug?: string | null;
	slug_perm?: string | null;
	/** The SPDX license identifier for this package. */
	spdx_license?: string | null;
	/** The synchronisation (in progress) stage of the package. */
	stage?: number | null;
	stage_str?: string | null;
	/** The datetime the package stage was updated at. */
	stage_updated_at?: string | null;
	/** The synchronisation status of the package. */
	status?: number | null;
	/** A textual description for the synchronous status reason (if any */
	status_reason?: string | null;
	status_str?: string | null;
	/** The datetime the package status was updated at. */
	status_updated_at?: string | null;
	status_url?: string | null;
	/** Absolute store path for the package, including store hash and name. */
	store_path?: string | null;
	subtype?: string | null;
	/** A one-liner synopsis of this package. */
	summary?: string | null;
	/** The datetime the package sync was finished at. */
	sync_finished_at?: string | null;
	/** Synchronisation progress (from 0-100) */
	sync_progress?: number | null;
	tags_automatic?: CloudsmithTags | null;
	tags_immutable?: CloudsmithTags | null;
	/** All static tags on the package, grouped by context. Static tags are derived from the package's properties at request time and carry a 'context' (rather than a tag type). Includes format-specific badges and the package's architecture, subtype, and extension. */
	tags_static?: { [key: string]: Array<string> } | null;
	type_display?: string | null;
	/** The date this package was uploaded. */
	uploaded_at?: string | null;
	uploader?: string | null;
	uploader_url?: string | null;
	/** The raw version for this package. */
	version?: string | null;
	version_orig?: string | null;
	/** Deprecated. The URL of the package's vulnerability scan results. */
	vulnerability_scan_results_url?: string | null;
};

export type CloudsmithCondaUpstream = {
	/** The authentication mode to use when accessing this upstream. */
	auth_mode?: string | null;
	/** Secret to provide with requests to upstream. */
	auth_secret?: string | null;
	/** Username to provide with requests to upstream. */
	auth_username?: string | null;
	/** Whether the upstream is available for use. */
	available?: boolean | null;
	/** Whether the upstream can be reindexed. */
	can_reindex?: boolean | null;
	/** The datetime the upstream source was created. */
	created_at?: string | null;
	disable_reason?: string | null;
	/** Human-readable explanation of why this upstream is disabled */
	disable_reason_text?: string | null;
	/** The key for extra header #1 to send to upstream. */
	extra_header_1?: string | null;
	/** The key for extra header #2 to send to upstream. */
	extra_header_2?: string | null;
	/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
	extra_value_1?: string | null;
	/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
	extra_value_2?: string | null;
	/** Whether the upstream has failed signature verification. */
	has_failed_signature_verification?: boolean | null;
	/** The number of packages available in this upstream source */
	index_package_count?: number | null;
	/** The current indexing status of this upstream source */
	index_status?: string | null;
	/** Whether or not this upstream is active and ready for requests. */
	is_active?: boolean | null;
	/** The last time this upstream source was indexed */
	last_indexed?: string | null;
	/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
	mode?: string | null;
	/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
	name?: string | null;
	/** When true, this upstream source is pending validation. */
	pending_validation?: boolean | null;
	/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
	priority?: number | null;
	slug_perm?: string | null;
	updated_at?: string | null;
	/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
	upstream_url?: string | null;
	/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
	verify_ssl?: boolean | null;
};

export type CloudsmithConnectedRepository = {
	/** Whether the current user has permission to view the target repository's settings. When false, `configured_upstreams` will be empty even if upstreams are configured. */
	can_view_target_repository_settings?: boolean | null;
	/** The upstream sources configured on the target repository, used to display which formats/upstreams the connection exposes. */
	configured_upstreams?: Array<CloudsmithConnectedRepositoryUpstream> | null;
	/** The date and time when the connection was created. */
	created_at?: string | null;
	disable_reason?: string | null;
	/** Human-readable explanation of why this connection is disabled. */
	disable_reason_text?: string | null;
	is_active?: boolean | null;
	/** Repositories are checked in ascending order (starting at 1). If multiple repositories have the same priority, the oldest one is used first. */
	priority?: number | null;
	slug_perm?: string | null;
	/** The slug of the target repository to connect to. */
	target_repository?: string | null;
	target_repository_summary?: CloudsmithConnectedRepositoryTargetSummary | null;
};

export type CloudsmithConnectedRepositoryTargetSummary = {
	is_private?: boolean | null;
	is_public?: boolean | null;
	package_count?: number | null;
	size?: number | null;
};

export type CloudsmithConnectedRepositoryUpstream = {
	/** The format/backend slug of the upstream (e.g. 'npm'). */
	type?: string | null;
	upstream_url?: string | null;
};

/** * `AF` - Afghanistan * `AX` - Åland Islands * `AL` - Albania * `DZ` - Algeria * `AS` - American Samoa * `AD` - Andorra * `AO` - Angola * `AI` - Anguilla * `AQ` - Antarctica * `AG` - Antigua and Barbuda * `AR` - Argentina * `AM` - Armenia * `AW` - Aruba * `AU` - Australia * `AT` - Austria * `AZ`… */
export type CloudsmithCountryEnum = string;

export type CloudsmithCranPackageUpload = {
	architectures?: Array<CloudsmithArchitecture> | null;
	cdn_url?: string | null;
	checksum_md5?: string | null;
	checksum_sha1?: string | null;
	checksum_sha256?: string | null;
	checksum_sha512?: string | null;
	/** A checksum of all of the package's dependencies. */
	dependencies_checksum_md5?: string | null;
	dependencies_url?: string | null;
	/** A textual description of this package. */
	description?: string | null;
	display_name?: string | null;
	/** Where the package originated, for example: 'upstream' (proxied/cached from a configured upstream), 'connected_repository' (blended in from a connected target repository), or 'manual_upload' (uploaded directly to Cloudsmith). */
	display_source?: string | null;
	distro?: CloudsmithDistribution | null;
	distro_version?: CloudsmithDistributionVersion | null;
	downloads?: number | null;
	/** The epoch of the package version (if any). */
	epoch?: number | null;
	extension?: string | null;
	filename?: string | null;
	files?: Array<CloudsmithPackageFile> | null;
	format?: string | null;
	format_url?: string | null;
	/** Amount of storage that will be freed if this package is deleted */
	freeable_storage?: number | null;
	fully_qualified_name?: string | null;
	/** Unique and permanent identifier for the package. */
	identifier_perm?: string | null;
	/** Return a map of identifier field names and their values. */
	identifiers?: { [key: string]: string | null } | null;
	indexed?: boolean | null;
	is_cancellable?: boolean | null;
	is_copyable?: boolean | null;
	is_deleteable?: boolean | null;
	is_downloadable?: boolean | null;
	is_hidden?: boolean | null;
	is_moveable?: boolean | null;
	is_quarantinable?: boolean | null;
	is_quarantined?: boolean | null;
	is_resyncable?: boolean | null;
	/** Deprecated. Whether the package can be scanned for vulnerabilities. */
	is_security_scannable?: boolean | null;
	is_sync_awaiting?: boolean | null;
	is_sync_completed?: boolean | null;
	is_sync_failed?: boolean | null;
	is_sync_in_flight?: boolean | null;
	is_sync_in_progress?: boolean | null;
	/** The license of this package. */
	license?: string | null;
	/** The name of this package. */
	name?: string | null;
	namespace?: string | null;
	namespace_url?: string | null;
	num_files?: number | null;
	origin_repository?: string | null;
	origin_repository_url?: string | null;
	/** Whether the package's SPDX license is OSI-approved. */
	osi_approved?: boolean | null;
	/** The type of package contents. */
	package_type?: number | null;
	/** Whether or not the package has violated any policy. */
	policy_violated?: boolean | null;
	/** Binary package uploads should specify the version of R they were built for. */
	r_version?: string | null;
	/** The raw license string. */
	raw_license?: string | null;
	/** The release of the package version (if any). */
	release?: string | null;
	/** The release notes for this package (if any). */
	release_notes?: string | null;
	repository?: string | null;
	repository_url?: string | null;
	/** Deprecated. The datetime the security scanning was completed. */
	security_scan_completed_at?: string | null;
	/** Deprecated. The datetime the security scanning was started. */
	security_scan_started_at?: string | null;
	/** Deprecated. The status of security scanning for the package. */
	security_scan_status?: string | null;
	/** Deprecated. The datetime the security scanning status was updated. */
	security_scan_status_updated_at?: string | null;
	self_html_url?: string | null;
	self_url?: string | null;
	self_webapp_url?: string | null;
	signature_url?: string | null;
	/** The calculated size of the package. */
	size?: number | null;
	/** The public unique identifier for the package. */
	slug?: string | null;
	slug_perm?: string | null;
	/** The SPDX license identifier for this package. */
	spdx_license?: string | null;
	/** The synchronisation (in progress) stage of the package. */
	stage?: number | null;
	stage_str?: string | null;
	/** The datetime the package stage was updated at. */
	stage_updated_at?: string | null;
	/** The synchronisation status of the package. */
	status?: number | null;
	/** A textual description for the synchronous status reason (if any */
	status_reason?: string | null;
	status_str?: string | null;
	/** The datetime the package status was updated at. */
	status_updated_at?: string | null;
	status_url?: string | null;
	/** Absolute store path for the package, including store hash and name. */
	store_path?: string | null;
	subtype?: string | null;
	/** A one-liner synopsis of this package. */
	summary?: string | null;
	/** The datetime the package sync was finished at. */
	sync_finished_at?: string | null;
	/** Synchronisation progress (from 0-100) */
	sync_progress?: number | null;
	tags_automatic?: CloudsmithTags | null;
	tags_immutable?: CloudsmithTags | null;
	/** All static tags on the package, grouped by context. Static tags are derived from the package's properties at request time and carry a 'context' (rather than a tag type). Includes format-specific badges and the package's architecture, subtype, and extension. */
	tags_static?: { [key: string]: Array<string> } | null;
	type_display?: string | null;
	/** The date this package was uploaded. */
	uploaded_at?: string | null;
	uploader?: string | null;
	uploader_url?: string | null;
	/** The raw version for this package. */
	version?: string | null;
	version_orig?: string | null;
	/** Deprecated. The URL of the package's vulnerability scan results. */
	vulnerability_scan_results_url?: string | null;
};

export type CloudsmithCranUpstream = {
	/** The authentication mode to use when accessing this upstream. */
	auth_mode?: string | null;
	/** Secret to provide with requests to upstream. */
	auth_secret?: string | null;
	/** Username to provide with requests to upstream. */
	auth_username?: string | null;
	/** Whether the upstream is available for use. */
	available?: boolean | null;
	/** Whether the upstream can be reindexed. */
	can_reindex?: boolean | null;
	/** The datetime the upstream source was created. */
	created_at?: string | null;
	disable_reason?: string | null;
	/** Human-readable explanation of why this upstream is disabled */
	disable_reason_text?: string | null;
	/** The key for extra header #1 to send to upstream. */
	extra_header_1?: string | null;
	/** The key for extra header #2 to send to upstream. */
	extra_header_2?: string | null;
	/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
	extra_value_1?: string | null;
	/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
	extra_value_2?: string | null;
	/** Whether the upstream has failed signature verification. */
	has_failed_signature_verification?: boolean | null;
	/** The number of packages available in this upstream source */
	index_package_count?: number | null;
	/** The current indexing status of this upstream source */
	index_status?: string | null;
	/** Whether or not this upstream is active and ready for requests. */
	is_active?: boolean | null;
	/** The last time this upstream source was indexed */
	last_indexed?: string | null;
	/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
	mode?: string | null;
	/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
	name?: string | null;
	/** When true, this upstream source is pending validation. */
	pending_validation?: boolean | null;
	/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
	priority?: number | null;
	slug_perm?: string | null;
	updated_at?: string | null;
	/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
	upstream_url?: string | null;
	/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
	verify_ssl?: boolean | null;
};

export type CloudsmithDartPackageUpload = {
	architectures?: Array<CloudsmithArchitecture> | null;
	cdn_url?: string | null;
	checksum_md5?: string | null;
	checksum_sha1?: string | null;
	checksum_sha256?: string | null;
	checksum_sha512?: string | null;
	/** A checksum of all of the package's dependencies. */
	dependencies_checksum_md5?: string | null;
	dependencies_url?: string | null;
	/** A textual description of this package. */
	description?: string | null;
	display_name?: string | null;
	/** Where the package originated, for example: 'upstream' (proxied/cached from a configured upstream), 'connected_repository' (blended in from a connected target repository), or 'manual_upload' (uploaded directly to Cloudsmith). */
	display_source?: string | null;
	distro?: CloudsmithDistribution | null;
	distro_version?: CloudsmithDistributionVersion | null;
	downloads?: number | null;
	/** The epoch of the package version (if any). */
	epoch?: number | null;
	extension?: string | null;
	filename?: string | null;
	files?: Array<CloudsmithPackageFile> | null;
	format?: string | null;
	format_url?: string | null;
	/** Amount of storage that will be freed if this package is deleted */
	freeable_storage?: number | null;
	fully_qualified_name?: string | null;
	/** Unique and permanent identifier for the package. */
	identifier_perm?: string | null;
	/** Return a map of identifier field names and their values. */
	identifiers?: { [key: string]: string | null } | null;
	indexed?: boolean | null;
	is_cancellable?: boolean | null;
	is_copyable?: boolean | null;
	is_deleteable?: boolean | null;
	is_downloadable?: boolean | null;
	is_hidden?: boolean | null;
	is_moveable?: boolean | null;
	is_quarantinable?: boolean | null;
	is_quarantined?: boolean | null;
	is_resyncable?: boolean | null;
	/** Deprecated. Whether the package can be scanned for vulnerabilities. */
	is_security_scannable?: boolean | null;
	is_sync_awaiting?: boolean | null;
	is_sync_completed?: boolean | null;
	is_sync_failed?: boolean | null;
	is_sync_in_flight?: boolean | null;
	is_sync_in_progress?: boolean | null;
	/** The license of this package. */
	license?: string | null;
	/** The name of this package. */
	name?: string | null;
	namespace?: string | null;
	namespace_url?: string | null;
	num_files?: number | null;
	origin_repository?: string | null;
	origin_repository_url?: string | null;
	/** Whether the package's SPDX license is OSI-approved. */
	osi_approved?: boolean | null;
	/** The type of package contents. */
	package_type?: number | null;
	/** Whether or not the package has violated any policy. */
	policy_violated?: boolean | null;
	/** The raw license string. */
	raw_license?: string | null;
	/** The release of the package version (if any). */
	release?: string | null;
	/** The release notes for this package (if any). */
	release_notes?: string | null;
	repository?: string | null;
	repository_url?: string | null;
	/** Deprecated. The datetime the security scanning was completed. */
	security_scan_completed_at?: string | null;
	/** Deprecated. The datetime the security scanning was started. */
	security_scan_started_at?: string | null;
	/** Deprecated. The status of security scanning for the package. */
	security_scan_status?: string | null;
	/** Deprecated. The datetime the security scanning status was updated. */
	security_scan_status_updated_at?: string | null;
	self_html_url?: string | null;
	self_url?: string | null;
	self_webapp_url?: string | null;
	signature_url?: string | null;
	/** The calculated size of the package. */
	size?: number | null;
	/** The public unique identifier for the package. */
	slug?: string | null;
	slug_perm?: string | null;
	/** The SPDX license identifier for this package. */
	spdx_license?: string | null;
	/** The synchronisation (in progress) stage of the package. */
	stage?: number | null;
	stage_str?: string | null;
	/** The datetime the package stage was updated at. */
	stage_updated_at?: string | null;
	/** The synchronisation status of the package. */
	status?: number | null;
	/** A textual description for the synchronous status reason (if any */
	status_reason?: string | null;
	status_str?: string | null;
	/** The datetime the package status was updated at. */
	status_updated_at?: string | null;
	status_url?: string | null;
	/** Absolute store path for the package, including store hash and name. */
	store_path?: string | null;
	subtype?: string | null;
	/** A one-liner synopsis of this package. */
	summary?: string | null;
	/** The datetime the package sync was finished at. */
	sync_finished_at?: string | null;
	/** Synchronisation progress (from 0-100) */
	sync_progress?: number | null;
	tags_automatic?: CloudsmithTags | null;
	tags_immutable?: CloudsmithTags | null;
	/** All static tags on the package, grouped by context. Static tags are derived from the package's properties at request time and carry a 'context' (rather than a tag type). Includes format-specific badges and the package's architecture, subtype, and extension. */
	tags_static?: { [key: string]: Array<string> } | null;
	type_display?: string | null;
	/** The date this package was uploaded. */
	uploaded_at?: string | null;
	uploader?: string | null;
	uploader_url?: string | null;
	/** The raw version for this package. */
	version?: string | null;
	version_orig?: string | null;
	/** Deprecated. The URL of the package's vulnerability scan results. */
	vulnerability_scan_results_url?: string | null;
};

export type CloudsmithDartUpstream = {
	/** The authentication mode to use when accessing this upstream. */
	auth_mode?: string | null;
	/** Secret to provide with requests to upstream. */
	auth_secret?: string | null;
	/** Username to provide with requests to upstream. */
	auth_username?: string | null;
	/** Whether the upstream is available for use. */
	available?: boolean | null;
	/** Whether the upstream can be reindexed. */
	can_reindex?: boolean | null;
	/** The datetime the upstream source was created. */
	created_at?: string | null;
	disable_reason?: string | null;
	/** Human-readable explanation of why this upstream is disabled */
	disable_reason_text?: string | null;
	/** The key for extra header #1 to send to upstream. */
	extra_header_1?: string | null;
	/** The key for extra header #2 to send to upstream. */
	extra_header_2?: string | null;
	/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
	extra_value_1?: string | null;
	/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
	extra_value_2?: string | null;
	/** Whether the upstream has failed signature verification. */
	has_failed_signature_verification?: boolean | null;
	/** The number of packages available in this upstream source */
	index_package_count?: number | null;
	/** The current indexing status of this upstream source */
	index_status?: string | null;
	/** Whether or not this upstream is active and ready for requests. */
	is_active?: boolean | null;
	/** The last time this upstream source was indexed */
	last_indexed?: string | null;
	/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
	mode?: string | null;
	/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
	name?: string | null;
	/** When true, this upstream source is pending validation. */
	pending_validation?: boolean | null;
	/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
	priority?: number | null;
	slug_perm?: string | null;
	updated_at?: string | null;
	/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
	upstream_url?: string | null;
	/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
	verify_ssl?: boolean | null;
};

export type CloudsmithDebPackageUpload = {
	architectures?: Array<CloudsmithArchitecture> | null;
	cdn_url?: string | null;
	checksum_md5?: string | null;
	checksum_sha1?: string | null;
	checksum_sha256?: string | null;
	checksum_sha512?: string | null;
	/** A checksum of all of the package's dependencies. */
	dependencies_checksum_md5?: string | null;
	dependencies_url?: string | null;
	/** A textual description of this package. */
	description?: string | null;
	display_name?: string | null;
	/** Where the package originated, for example: 'upstream' (proxied/cached from a configured upstream), 'connected_repository' (blended in from a connected target repository), or 'manual_upload' (uploaded directly to Cloudsmith). */
	display_source?: string | null;
	distro?: CloudsmithDistribution | null;
	distro_version?: CloudsmithDistributionVersion | null;
	downloads?: number | null;
	/** The epoch of the package version (if any). */
	epoch?: number | null;
	extension?: string | null;
	filename?: string | null;
	files?: Array<CloudsmithPackageFile> | null;
	format?: string | null;
	format_url?: string | null;
	/** Amount of storage that will be freed if this package is deleted */
	freeable_storage?: number | null;
	fully_qualified_name?: string | null;
	/** Unique and permanent identifier for the package. */
	identifier_perm?: string | null;
	/** Return a map of identifier field names and their values. */
	identifiers?: { [key: string]: string | null } | null;
	indexed?: boolean | null;
	is_cancellable?: boolean | null;
	is_copyable?: boolean | null;
	is_deleteable?: boolean | null;
	is_downloadable?: boolean | null;
	is_hidden?: boolean | null;
	is_moveable?: boolean | null;
	is_quarantinable?: boolean | null;
	is_quarantined?: boolean | null;
	is_resyncable?: boolean | null;
	/** Deprecated. Whether the package can be scanned for vulnerabilities. */
	is_security_scannable?: boolean | null;
	is_sync_awaiting?: boolean | null;
	is_sync_completed?: boolean | null;
	is_sync_failed?: boolean | null;
	is_sync_in_flight?: boolean | null;
	is_sync_in_progress?: boolean | null;
	/** The license of this package. */
	license?: string | null;
	/** The name of this package. */
	name?: string | null;
	namespace?: string | null;
	namespace_url?: string | null;
	num_files?: number | null;
	origin_repository?: string | null;
	origin_repository_url?: string | null;
	/** Whether the package's SPDX license is OSI-approved. */
	osi_approved?: boolean | null;
	/** The type of package contents. */
	package_type?: number | null;
	/** Whether or not the package has violated any policy. */
	policy_violated?: boolean | null;
	/** The raw license string. */
	raw_license?: string | null;
	/** The release of the package version (if any). */
	release?: string | null;
	/** The release notes for this package (if any). */
	release_notes?: string | null;
	repository?: string | null;
	repository_url?: string | null;
	/** Deprecated. The datetime the security scanning was completed. */
	security_scan_completed_at?: string | null;
	/** Deprecated. The datetime the security scanning was started. */
	security_scan_started_at?: string | null;
	/** Deprecated. The status of security scanning for the package. */
	security_scan_status?: string | null;
	/** Deprecated. The datetime the security scanning status was updated. */
	security_scan_status_updated_at?: string | null;
	self_html_url?: string | null;
	self_url?: string | null;
	self_webapp_url?: string | null;
	signature_url?: string | null;
	/** The calculated size of the package. */
	size?: number | null;
	/** The public unique identifier for the package. */
	slug?: string | null;
	slug_perm?: string | null;
	/** The SPDX license identifier for this package. */
	spdx_license?: string | null;
	/** The synchronisation (in progress) stage of the package. */
	stage?: number | null;
	stage_str?: string | null;
	/** The datetime the package stage was updated at. */
	stage_updated_at?: string | null;
	/** The synchronisation status of the package. */
	status?: number | null;
	/** A textual description for the synchronous status reason (if any */
	status_reason?: string | null;
	status_str?: string | null;
	/** The datetime the package status was updated at. */
	status_updated_at?: string | null;
	status_url?: string | null;
	/** Absolute store path for the package, including store hash and name. */
	store_path?: string | null;
	subtype?: string | null;
	/** A one-liner synopsis of this package. */
	summary?: string | null;
	/** The datetime the package sync was finished at. */
	sync_finished_at?: string | null;
	/** Synchronisation progress (from 0-100) */
	sync_progress?: number | null;
	tags_automatic?: CloudsmithTags | null;
	tags_immutable?: CloudsmithTags | null;
	/** All static tags on the package, grouped by context. Static tags are derived from the package's properties at request time and carry a 'context' (rather than a tag type). Includes format-specific badges and the package's architecture, subtype, and extension. */
	tags_static?: { [key: string]: Array<string> } | null;
	type_display?: string | null;
	/** The date this package was uploaded. */
	uploaded_at?: string | null;
	uploader?: string | null;
	uploader_url?: string | null;
	/** The raw version for this package. */
	version?: string | null;
	version_orig?: string | null;
	/** Deprecated. The URL of the package's vulnerability scan results. */
	vulnerability_scan_results_url?: string | null;
};

export type CloudsmithDebUpstream = {
	/** The authentication mode to use when accessing this upstream. */
	auth_mode?: string | null;
	/** Secret to provide with requests to upstream. */
	auth_secret?: string | null;
	/** Username to provide with requests to upstream. */
	auth_username?: string | null;
	/** Whether the upstream is available for use. */
	available?: boolean | null;
	/** Whether the upstream can be reindexed. */
	can_reindex?: boolean | null;
	/** The component to fetch from the upstream */
	component?: string | null;
	/** The datetime the upstream source was created. */
	created_at?: string | null;
	disable_reason?: string | null;
	/** Human-readable explanation of why this upstream is disabled */
	disable_reason_text?: string | null;
	/** The distribution version that packages found on this upstream could be associated with. */
	distro_versions?: Array<string> | null;
	/** The key for extra header #1 to send to upstream. */
	extra_header_1?: string | null;
	/** The key for extra header #2 to send to upstream. */
	extra_header_2?: string | null;
	/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
	extra_value_1?: string | null;
	/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
	extra_value_2?: string | null;
	gpg_key_fingerprint_short?: string | null;
	/** A public GPG key to associate with packages found on this upstream. When using the Cloudsmith setup script, this GPG key will be automatically imported on your deployment machines to allow upstream packages to validate and install. */
	gpg_key_inline?: string | null;
	/** When provided, Cloudsmith will fetch, validate, and associate a public GPG key found at the provided URL. When using the Cloudsmith setup script, this GPG key will be automatically imported on your deployment machines to allow upstream packages to validate and install. */
	gpg_key_url?: string | null;
	/** The GPG signature verification mode for this upstream. */
	gpg_verification?: string | null;
	/** Whether the upstream has failed signature verification. */
	has_failed_signature_verification?: boolean | null;
	/** When true, source packages will be available from this upstream. */
	include_sources?: boolean | null;
	/** The number of packages available in this upstream source */
	index_package_count?: number | null;
	/** The current indexing status of this upstream source */
	index_status?: string | null;
	/** Whether or not this upstream is active and ready for requests. */
	is_active?: boolean | null;
	/** The last time this upstream source was indexed */
	last_indexed?: string | null;
	/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
	mode?: string | null;
	/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
	name?: string | null;
	/** When true, this upstream source is pending validation. */
	pending_validation?: boolean | null;
	/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
	priority?: number | null;
	slug_perm?: string | null;
	updated_at?: string | null;
	/** The distribution to fetch from the upstream */
	upstream_distribution?: string | null;
	/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
	upstream_url?: string | null;
	/** The signature verification status for this upstream. */
	verification_status?: string | null;
	/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
	verify_ssl?: boolean | null;
};

/** The distributions supported by this package format */
export type CloudsmithDistribution = {
	name?: string | null;
	self_url?: string | null;
	/** The slug identifier for this distribution */
	slug?: string | null;
	variants?: string | null;
} | null;

export type CloudsmithDistributionFull = {
	format?: string | null;
	format_url?: string | null;
	name?: string | null;
	self_url?: string | null;
	/** The slug identifier for this distribution */
	slug?: string | null;
	variants?: string | null;
	/** A list of the versions for this distribution */
	versions?: Array<CloudsmithDistributionVersion> | null;
};

/** A list of the versions for this distribution */
export type CloudsmithDistributionVersion = {
	/** The textual name for this version. */
	name?: string | null;
	/** The slug identifier for this version */
	slug?: string | null;
};

export type CloudsmithDockerPackageUpload = {
	architectures?: Array<CloudsmithArchitecture> | null;
	cdn_url?: string | null;
	checksum_md5?: string | null;
	checksum_sha1?: string | null;
	checksum_sha256?: string | null;
	checksum_sha512?: string | null;
	/** A checksum of all of the package's dependencies. */
	dependencies_checksum_md5?: string | null;
	dependencies_url?: string | null;
	/** A textual description of this package. */
	description?: string | null;
	display_name?: string | null;
	/** Where the package originated, for example: 'upstream' (proxied/cached from a configured upstream), 'connected_repository' (blended in from a connected target repository), or 'manual_upload' (uploaded directly to Cloudsmith). */
	display_source?: string | null;
	distro?: CloudsmithDistribution | null;
	distro_version?: CloudsmithDistributionVersion | null;
	downloads?: number | null;
	/** The epoch of the package version (if any). */
	epoch?: number | null;
	extension?: string | null;
	filename?: string | null;
	files?: Array<CloudsmithPackageFile> | null;
	format?: string | null;
	format_url?: string | null;
	/** Amount of storage that will be freed if this package is deleted */
	freeable_storage?: number | null;
	fully_qualified_name?: string | null;
	/** Unique and permanent identifier for the package. */
	identifier_perm?: string | null;
	/** Return a map of identifier field names and their values. */
	identifiers?: { [key: string]: string | null } | null;
	indexed?: boolean | null;
	is_cancellable?: boolean | null;
	is_copyable?: boolean | null;
	is_deleteable?: boolean | null;
	is_downloadable?: boolean | null;
	is_hidden?: boolean | null;
	is_moveable?: boolean | null;
	is_quarantinable?: boolean | null;
	is_quarantined?: boolean | null;
	is_resyncable?: boolean | null;
	/** Deprecated. Whether the package can be scanned for vulnerabilities. */
	is_security_scannable?: boolean | null;
	is_sync_awaiting?: boolean | null;
	is_sync_completed?: boolean | null;
	is_sync_failed?: boolean | null;
	is_sync_in_flight?: boolean | null;
	is_sync_in_progress?: boolean | null;
	/** The license of this package. */
	license?: string | null;
	/** The name of this package. */
	name?: string | null;
	namespace?: string | null;
	namespace_url?: string | null;
	num_files?: number | null;
	origin_repository?: string | null;
	origin_repository_url?: string | null;
	/** Whether the package's SPDX license is OSI-approved. */
	osi_approved?: boolean | null;
	/** The type of package contents. */
	package_type?: number | null;
	/** Whether or not the package has violated any policy. */
	policy_violated?: boolean | null;
	/** The raw license string. */
	raw_license?: string | null;
	/** The release of the package version (if any). */
	release?: string | null;
	/** The release notes for this package (if any). */
	release_notes?: string | null;
	repository?: string | null;
	repository_url?: string | null;
	/** Deprecated. The datetime the security scanning was completed. */
	security_scan_completed_at?: string | null;
	/** Deprecated. The datetime the security scanning was started. */
	security_scan_started_at?: string | null;
	/** Deprecated. The status of security scanning for the package. */
	security_scan_status?: string | null;
	/** Deprecated. The datetime the security scanning status was updated. */
	security_scan_status_updated_at?: string | null;
	self_html_url?: string | null;
	self_url?: string | null;
	self_webapp_url?: string | null;
	signature_url?: string | null;
	/** The calculated size of the package. */
	size?: number | null;
	/** The public unique identifier for the package. */
	slug?: string | null;
	slug_perm?: string | null;
	/** The SPDX license identifier for this package. */
	spdx_license?: string | null;
	/** The synchronisation (in progress) stage of the package. */
	stage?: number | null;
	stage_str?: string | null;
	/** The datetime the package stage was updated at. */
	stage_updated_at?: string | null;
	/** The synchronisation status of the package. */
	status?: number | null;
	/** A textual description for the synchronous status reason (if any */
	status_reason?: string | null;
	status_str?: string | null;
	/** The datetime the package status was updated at. */
	status_updated_at?: string | null;
	status_url?: string | null;
	/** Absolute store path for the package, including store hash and name. */
	store_path?: string | null;
	subtype?: string | null;
	/** A one-liner synopsis of this package. */
	summary?: string | null;
	/** The datetime the package sync was finished at. */
	sync_finished_at?: string | null;
	/** Synchronisation progress (from 0-100) */
	sync_progress?: number | null;
	tags_automatic?: CloudsmithTags | null;
	tags_immutable?: CloudsmithTags | null;
	/** All static tags on the package, grouped by context. Static tags are derived from the package's properties at request time and carry a 'context' (rather than a tag type). Includes format-specific badges and the package's architecture, subtype, and extension. */
	tags_static?: { [key: string]: Array<string> } | null;
	type_display?: string | null;
	/** The date this package was uploaded. */
	uploaded_at?: string | null;
	uploader?: string | null;
	uploader_url?: string | null;
	/** The raw version for this package. */
	version?: string | null;
	version_orig?: string | null;
	/** Deprecated. The URL of the package's vulnerability scan results. */
	vulnerability_scan_results_url?: string | null;
};

export type CloudsmithDockerUpstream = {
	/** The authentication mode to use when accessing this upstream. */
	auth_mode?: string | null;
	/** Secret to provide with requests to upstream. */
	auth_secret?: string | null;
	/** Username to provide with requests to upstream. */
	auth_username?: string | null;
	/** Whether the upstream is available for use. */
	available?: boolean | null;
	/** The datetime the upstream source was created. */
	created_at?: string | null;
	disable_reason?: string | null;
	/** Human-readable explanation of why this upstream is disabled */
	disable_reason_text?: string | null;
	/** The key for extra header #1 to send to upstream. */
	extra_header_1?: string | null;
	/** The key for extra header #2 to send to upstream. */
	extra_header_2?: string | null;
	/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
	extra_value_1?: string | null;
	/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
	extra_value_2?: string | null;
	/** Whether the upstream has failed signature verification. */
	has_failed_signature_verification?: boolean | null;
	/** Whether or not this upstream is active and ready for requests. */
	is_active?: boolean | null;
	/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
	mode?: string | null;
	/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
	name?: string | null;
	/** When true, this upstream source is pending validation. */
	pending_validation?: boolean | null;
	/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
	priority?: number | null;
	slug_perm?: string | null;
	updated_at?: string | null;
	/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
	upstream_url?: string | null;
	/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
	verify_ssl?: boolean | null;
};

/** A domain that serves a workspace, either custom or Cloudsmith-owned. */
export type CloudsmithDomain = {
	/** The hostname clients address the domain by, without a scheme or path. The same hostname may serve more than one domain type. */
	domain_name?: string | null;
	/** The purpose the domain serves. A native API type names the package format, and the interface for a format served over OCI (e.g. `NATIVE_HELM_OCI`). * `DOWNLOAD` - Downloads * `UPLOAD` - Uploads * `CLOUDSMITH_API` - Cloudsmith API * `NATIVE_SKILLS` - Native API: AI skills * `NATIVE_CARGO` -… */
	domain_type?: CloudsmithDomainTypeEnum | null;
	/** The slug of the repository the domain is restricted to, or `null` if it serves the whole workspace. */
	repository?: string | null;
	/** The scope of the domain. `GLOBAL` for a Cloudsmith-owned domain, `WORKSPACE` for a custom domain without a repository, and `REPOSITORY` for a custom domain restricted to `repository`. * `GLOBAL` - Global * `WORKSPACE` - Workspace * `REPOSITORY` - Repository */
	domain_scope?: CloudsmithDomainScopeEnum | null;
};

/** * `GLOBAL` - Global * `WORKSPACE` - Workspace * `REPOSITORY` - Repository */
export type CloudsmithDomainScopeEnum = string;

/** * `DOWNLOAD` - Downloads * `UPLOAD` - Uploads * `CLOUDSMITH_API` - Cloudsmith API * `NATIVE_SKILLS` - Native API: AI skills * `NATIVE_CARGO` - Native API: Cargo * `NATIVE_COMPOSER` - Native API: Composer * `NATIVE_CONAN` - Native API: Conan * `NATIVE_CONDA` - Native API: Conda * `NATIVE_DART` -… */
export type CloudsmithDomainTypeEnum = string;

/** The dynamic mappings of `mapping_claim` values to service accounts. Cannot be provided if `service_accounts` is also set. Note: This field and the dynamic mappings feature are still in early access. Breaking changes are possible as we receive feedback on this feature. */
export type CloudsmithDynamicMapping = {
	/** The OIDC token claim value that must be present in the token for it to successfully authenticate as the mapped `service_account`. Note: This field and the dynamic mappings feature are still in early access. Breaking changes are possible as we receive feedback on this feature. */
	claim_value?: string | null;
	/** The service account associated with the provider setting and `claim_value` Note: This field and the dynamic mappings feature are still in early access. Breaking changes are possible as we receive feedback on this feature. */
	service_account?: string | null;
};

export type CloudsmithEntitlementUsageMetrics = {
	tokens?: CloudsmithCommonMetrics | null;
};

export type CloudsmithEula = {
	/** A unique identifier that you can use for your own EULA tracking purposes. This might be a date, or a semantic version, etc. The only requirement is that it is unique across multiple EULAs. */
	identifier?: string | null;
	/** A sequential identifier that increments by one for each new commit in a repository. */
	number?: number | null;
} | null;

/** * `SYNC` - sync * `DELETE` - delete * `COPY` - copy * `MOVE` - move * `RESYNC` - resync * `REPUBLISH` - republish * `UNPUBLISH` - unpublish * `TAGS_CHANGED` - tags changed * `QUARANTINE` - quarantined * `RESTORE` - restored * `POLICY_VIOLATION` - policy violation * `HARD_DELETE` - hard delete *… */
export type CloudsmithEventActionEnum = string;

export type CloudsmithFormat = {
	/** Description of the package format */
	description?: string | null;
	/** The distributions supported by this package format */
	distributions?: Array<CloudsmithDistribution> | null;
	/** A non-exhaustive list of extensions supported */
	extensions?: Array<string> | null;
	/** Name for the package format */
	name?: string | null;
	/** If true the package format is a premium-only feature */
	premium?: boolean | null;
	/** The minimum plan id required for this package format */
	premium_plan_id?: string | null;
	/** The minimum plan name required for this package format */
	premium_plan_name?: string | null;
	/** Slug for the package format */
	slug?: string | null;
	supports?: CloudsmithFormatSupport | null;
};

/** * `DEB` - Debian * `RPM` - RedHat * `RUBY` - Ruby * `PYTHON` - Python * `MAVEN` - Maven * `BOWER` - Bower * `DOCKER` - Docker * `RAW` - Raw * `CHOCOLATEY` - Chocolatey * `NPM` - npm * `NUGET` - NuGet * `VAGRANT` - Vagrant * `COMPOSER` - Composer * `ALPINE` - Alpine * `HELM` - Helm * `CONAN` -… */
export type CloudsmithFormatEnum = string;

/** A set of what the package format supports */
export type CloudsmithFormatSupport = {
	/** If true the package format supports dependencies */
	dependencies?: boolean | null;
	/** If true the package format supports distributions */
	distributions?: boolean | null;
	/** If true the package format supports file lists */
	file_lists?: boolean | null;
	/** If true the package format supports filepaths */
	filepaths?: boolean | null;
	/** If true the package format supports metadata */
	metadata?: boolean | null;
	upstreams?: CloudsmithFormatSupportUpstream | null;
	/** If true the package format supports versioning */
	versioning?: boolean | null;
};

/** The upstream support for the package format */
export type CloudsmithFormatSupportUpstream = {
	/** The authentication modes supported by the upstream format */
	auth_modes?: Array<string> | null;
	/** If true the upstream format supports cache-only mode. */
	cache_only?: boolean | null;
	/** If true the upstream format supports caching */
	caching?: boolean | null;
	/** If true the upstream format supports indexing */
	indexing?: boolean | null;
	/** The behavior of the upstream when indexing */
	indexing_behavior?: string | null;
	/** If true the upstream format supports proxying */
	proxying?: boolean | null;
	/** The signature verification supported by the upstream format */
	signature_verification?: string | null;
	/** If true the upstream format supports configurable trust levels (trusted vs untrusted) for upstream sources. */
	trust?: boolean | null;
};

export type CloudsmithGenericPackageUpload = {
	architectures?: Array<CloudsmithArchitecture> | null;
	cdn_url?: string | null;
	checksum_md5?: string | null;
	checksum_sha1?: string | null;
	checksum_sha256?: string | null;
	checksum_sha512?: string | null;
	/** A checksum of all of the package's dependencies. */
	dependencies_checksum_md5?: string | null;
	dependencies_url?: string | null;
	/** A textual description of this package. */
	description?: string | null;
	display_name?: string | null;
	/** Where the package originated, for example: 'upstream' (proxied/cached from a configured upstream), 'connected_repository' (blended in from a connected target repository), or 'manual_upload' (uploaded directly to Cloudsmith). */
	display_source?: string | null;
	distro?: CloudsmithDistribution | null;
	distro_version?: CloudsmithDistributionVersion | null;
	downloads?: number | null;
	/** The epoch of the package version (if any). */
	epoch?: number | null;
	extension?: string | null;
	filename?: string | null;
	files?: Array<CloudsmithPackageFile> | null;
	format?: string | null;
	format_url?: string | null;
	/** Amount of storage that will be freed if this package is deleted */
	freeable_storage?: number | null;
	fully_qualified_name?: string | null;
	/** Unique and permanent identifier for the package. */
	identifier_perm?: string | null;
	/** Return a map of identifier field names and their values. */
	identifiers?: { [key: string]: string | null } | null;
	indexed?: boolean | null;
	is_cancellable?: boolean | null;
	is_copyable?: boolean | null;
	is_deleteable?: boolean | null;
	is_downloadable?: boolean | null;
	is_hidden?: boolean | null;
	is_moveable?: boolean | null;
	is_quarantinable?: boolean | null;
	is_quarantined?: boolean | null;
	is_resyncable?: boolean | null;
	/** Deprecated. Whether the package can be scanned for vulnerabilities. */
	is_security_scannable?: boolean | null;
	is_sync_awaiting?: boolean | null;
	is_sync_completed?: boolean | null;
	is_sync_failed?: boolean | null;
	is_sync_in_flight?: boolean | null;
	is_sync_in_progress?: boolean | null;
	/** The license of this package. */
	license?: string | null;
	/** The name of this package. */
	name?: string | null;
	namespace?: string | null;
	namespace_url?: string | null;
	num_files?: number | null;
	origin_repository?: string | null;
	origin_repository_url?: string | null;
	/** Whether the package's SPDX license is OSI-approved. */
	osi_approved?: boolean | null;
	/** The type of package contents. */
	package_type?: number | null;
	/** Whether or not the package has violated any policy. */
	policy_violated?: boolean | null;
	/** The raw license string. */
	raw_license?: string | null;
	/** The release of the package version (if any). */
	release?: string | null;
	/** The release notes for this package (if any). */
	release_notes?: string | null;
	repository?: string | null;
	repository_url?: string | null;
	/** Deprecated. The datetime the security scanning was completed. */
	security_scan_completed_at?: string | null;
	/** Deprecated. The datetime the security scanning was started. */
	security_scan_started_at?: string | null;
	/** Deprecated. The status of security scanning for the package. */
	security_scan_status?: string | null;
	/** Deprecated. The datetime the security scanning status was updated. */
	security_scan_status_updated_at?: string | null;
	self_html_url?: string | null;
	self_url?: string | null;
	self_webapp_url?: string | null;
	signature_url?: string | null;
	/** The calculated size of the package. */
	size?: number | null;
	/** The public unique identifier for the package. */
	slug?: string | null;
	slug_perm?: string | null;
	/** The SPDX license identifier for this package. */
	spdx_license?: string | null;
	/** The synchronisation (in progress) stage of the package. */
	stage?: number | null;
	stage_str?: string | null;
	/** The datetime the package stage was updated at. */
	stage_updated_at?: string | null;
	/** The synchronisation status of the package. */
	status?: number | null;
	/** A textual description for the synchronous status reason (if any */
	status_reason?: string | null;
	status_str?: string | null;
	/** The datetime the package status was updated at. */
	status_updated_at?: string | null;
	status_url?: string | null;
	/** Absolute store path for the package, including store hash and name. */
	store_path?: string | null;
	subtype?: string | null;
	/** A one-liner synopsis of this package. */
	summary?: string | null;
	/** The datetime the package sync was finished at. */
	sync_finished_at?: string | null;
	/** Synchronisation progress (from 0-100) */
	sync_progress?: number | null;
	tags_automatic?: CloudsmithTags | null;
	tags_immutable?: CloudsmithTags | null;
	/** All static tags on the package, grouped by context. Static tags are derived from the package's properties at request time and carry a 'context' (rather than a tag type). Includes format-specific badges and the package's architecture, subtype, and extension. */
	tags_static?: { [key: string]: Array<string> } | null;
	type_display?: string | null;
	/** The date this package was uploaded. */
	uploaded_at?: string | null;
	uploader?: string | null;
	uploader_url?: string | null;
	/** The raw version for this package. */
	version?: string | null;
	version_orig?: string | null;
	/** Deprecated. The URL of the package's vulnerability scan results. */
	vulnerability_scan_results_url?: string | null;
};

export type CloudsmithGenericUpstream = {
	/** The authentication mode to use when accessing this upstream. */
	auth_mode?: string | null;
	/** Secret to provide with requests to upstream. */
	auth_secret?: string | null;
	/** Username to provide with requests to upstream. */
	auth_username?: string | null;
	/** Whether the upstream is available for use. */
	available?: boolean | null;
	/** Whether the upstream can be reindexed. */
	can_reindex?: boolean | null;
	/** The datetime the upstream source was created. */
	created_at?: string | null;
	disable_reason?: string | null;
	/** Human-readable explanation of why this upstream is disabled */
	disable_reason_text?: string | null;
	/** The key for extra header #1 to send to upstream. */
	extra_header_1?: string | null;
	/** The key for extra header #2 to send to upstream. */
	extra_header_2?: string | null;
	/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
	extra_value_1?: string | null;
	/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
	extra_value_2?: string | null;
	/** Whether the upstream has failed signature verification. */
	has_failed_signature_verification?: boolean | null;
	/** The number of packages available in this upstream source */
	index_package_count?: number | null;
	/** The current indexing status of this upstream source */
	index_status?: string | null;
	/** Whether or not this upstream is active and ready for requests. */
	is_active?: boolean | null;
	/** The last time this upstream source was indexed */
	last_indexed?: string | null;
	/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
	mode?: string | null;
	/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
	name?: string | null;
	/** When true, this upstream source is pending validation. */
	pending_validation?: boolean | null;
	/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
	priority?: number | null;
	slug_perm?: string | null;
	updated_at?: string | null;
	/** A unique prefix used to distinguish this upstream source within the repository. Generic upstreams can represent entirely different file servers, and we do not attempt to blend them. The prefix ensures each source remains separate, and requests including this prefix are routed to the correct… */
	upstream_prefix?: string | null;
	/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
	upstream_url?: string | null;
	/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
	verify_ssl?: boolean | null;
};

export type CloudsmithGeoIpLocation = {
	city?: string | null;
	continent?: string | null;
	country?: string | null;
	country_code?: string | null;
	latitude?: string | null;
	longitude?: string | null;
	postal_code?: string | null;
};

export type CloudsmithGoPackageUpload = {
	architectures?: Array<CloudsmithArchitecture> | null;
	cdn_url?: string | null;
	checksum_md5?: string | null;
	checksum_sha1?: string | null;
	checksum_sha256?: string | null;
	checksum_sha512?: string | null;
	/** A checksum of all of the package's dependencies. */
	dependencies_checksum_md5?: string | null;
	dependencies_url?: string | null;
	/** A textual description of this package. */
	description?: string | null;
	display_name?: string | null;
	/** Where the package originated, for example: 'upstream' (proxied/cached from a configured upstream), 'connected_repository' (blended in from a connected target repository), or 'manual_upload' (uploaded directly to Cloudsmith). */
	display_source?: string | null;
	distro?: CloudsmithDistribution | null;
	distro_version?: CloudsmithDistributionVersion | null;
	downloads?: number | null;
	/** The epoch of the package version (if any). */
	epoch?: number | null;
	extension?: string | null;
	filename?: string | null;
	files?: Array<CloudsmithPackageFile> | null;
	format?: string | null;
	format_url?: string | null;
	/** Amount of storage that will be freed if this package is deleted */
	freeable_storage?: number | null;
	fully_qualified_name?: string | null;
	/** Unique and permanent identifier for the package. */
	identifier_perm?: string | null;
	/** Return a map of identifier field names and their values. */
	identifiers?: { [key: string]: string | null } | null;
	indexed?: boolean | null;
	is_cancellable?: boolean | null;
	is_copyable?: boolean | null;
	is_deleteable?: boolean | null;
	is_downloadable?: boolean | null;
	is_hidden?: boolean | null;
	is_moveable?: boolean | null;
	is_quarantinable?: boolean | null;
	is_quarantined?: boolean | null;
	is_resyncable?: boolean | null;
	/** Deprecated. Whether the package can be scanned for vulnerabilities. */
	is_security_scannable?: boolean | null;
	is_sync_awaiting?: boolean | null;
	is_sync_completed?: boolean | null;
	is_sync_failed?: boolean | null;
	is_sync_in_flight?: boolean | null;
	is_sync_in_progress?: boolean | null;
	/** The license of this package. */
	license?: string | null;
	/** The name of this package. */
	name?: string | null;
	namespace?: string | null;
	namespace_url?: string | null;
	num_files?: number | null;
	origin_repository?: string | null;
	origin_repository_url?: string | null;
	/** Whether the package's SPDX license is OSI-approved. */
	osi_approved?: boolean | null;
	/** The type of package contents. */
	package_type?: number | null;
	/** Whether or not the package has violated any policy. */
	policy_violated?: boolean | null;
	/** The raw license string. */
	raw_license?: string | null;
	/** The release of the package version (if any). */
	release?: string | null;
	/** The release notes for this package (if any). */
	release_notes?: string | null;
	repository?: string | null;
	repository_url?: string | null;
	/** Deprecated. The datetime the security scanning was completed. */
	security_scan_completed_at?: string | null;
	/** Deprecated. The datetime the security scanning was started. */
	security_scan_started_at?: string | null;
	/** Deprecated. The status of security scanning for the package. */
	security_scan_status?: string | null;
	/** Deprecated. The datetime the security scanning status was updated. */
	security_scan_status_updated_at?: string | null;
	self_html_url?: string | null;
	self_url?: string | null;
	self_webapp_url?: string | null;
	signature_url?: string | null;
	/** The calculated size of the package. */
	size?: number | null;
	/** The public unique identifier for the package. */
	slug?: string | null;
	slug_perm?: string | null;
	/** The SPDX license identifier for this package. */
	spdx_license?: string | null;
	/** The synchronisation (in progress) stage of the package. */
	stage?: number | null;
	stage_str?: string | null;
	/** The datetime the package stage was updated at. */
	stage_updated_at?: string | null;
	/** The synchronisation status of the package. */
	status?: number | null;
	/** A textual description for the synchronous status reason (if any */
	status_reason?: string | null;
	status_str?: string | null;
	/** The datetime the package status was updated at. */
	status_updated_at?: string | null;
	status_url?: string | null;
	/** Absolute store path for the package, including store hash and name. */
	store_path?: string | null;
	subtype?: string | null;
	/** A one-liner synopsis of this package. */
	summary?: string | null;
	/** The datetime the package sync was finished at. */
	sync_finished_at?: string | null;
	/** Synchronisation progress (from 0-100) */
	sync_progress?: number | null;
	tags_automatic?: CloudsmithTags | null;
	tags_immutable?: CloudsmithTags | null;
	/** All static tags on the package, grouped by context. Static tags are derived from the package's properties at request time and carry a 'context' (rather than a tag type). Includes format-specific badges and the package's architecture, subtype, and extension. */
	tags_static?: { [key: string]: Array<string> } | null;
	type_display?: string | null;
	/** The date this package was uploaded. */
	uploaded_at?: string | null;
	uploader?: string | null;
	uploader_url?: string | null;
	/** The raw version for this package. */
	version?: string | null;
	version_orig?: string | null;
	/** Deprecated. The URL of the package's vulnerability scan results. */
	vulnerability_scan_results_url?: string | null;
};

export type CloudsmithGoUpstream = {
	/** The authentication mode to use when accessing this upstream. */
	auth_mode?: string | null;
	/** Secret to provide with requests to upstream. */
	auth_secret?: string | null;
	/** Username to provide with requests to upstream. */
	auth_username?: string | null;
	/** Whether the upstream is available for use. */
	available?: boolean | null;
	/** Whether the upstream can be reindexed. */
	can_reindex?: boolean | null;
	/** The datetime the upstream source was created. */
	created_at?: string | null;
	disable_reason?: string | null;
	/** Human-readable explanation of why this upstream is disabled */
	disable_reason_text?: string | null;
	/** The key for extra header #1 to send to upstream. */
	extra_header_1?: string | null;
	/** The key for extra header #2 to send to upstream. */
	extra_header_2?: string | null;
	/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
	extra_value_1?: string | null;
	/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
	extra_value_2?: string | null;
	/** Whether the upstream has failed signature verification. */
	has_failed_signature_verification?: boolean | null;
	/** The number of packages available in this upstream source */
	index_package_count?: number | null;
	/** The current indexing status of this upstream source */
	index_status?: string | null;
	/** Whether or not this upstream is active and ready for requests. */
	is_active?: boolean | null;
	/** The last time this upstream source was indexed */
	last_indexed?: string | null;
	/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
	mode?: string | null;
	/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
	name?: string | null;
	/** When true, this upstream source is pending validation. */
	pending_validation?: boolean | null;
	/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
	priority?: number | null;
	slug_perm?: string | null;
	updated_at?: string | null;
	/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
	upstream_url?: string | null;
	/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
	verify_ssl?: boolean | null;
};

export type CloudsmithHelmPackageUpload = {
	architectures?: Array<CloudsmithArchitecture> | null;
	cdn_url?: string | null;
	checksum_md5?: string | null;
	checksum_sha1?: string | null;
	checksum_sha256?: string | null;
	checksum_sha512?: string | null;
	/** A checksum of all of the package's dependencies. */
	dependencies_checksum_md5?: string | null;
	dependencies_url?: string | null;
	/** A textual description of this package. */
	description?: string | null;
	display_name?: string | null;
	/** Where the package originated, for example: 'upstream' (proxied/cached from a configured upstream), 'connected_repository' (blended in from a connected target repository), or 'manual_upload' (uploaded directly to Cloudsmith). */
	display_source?: string | null;
	distro?: CloudsmithDistribution | null;
	distro_version?: CloudsmithDistributionVersion | null;
	downloads?: number | null;
	/** The epoch of the package version (if any). */
	epoch?: number | null;
	extension?: string | null;
	filename?: string | null;
	files?: Array<CloudsmithPackageFile> | null;
	format?: string | null;
	format_url?: string | null;
	/** Amount of storage that will be freed if this package is deleted */
	freeable_storage?: number | null;
	fully_qualified_name?: string | null;
	/** Unique and permanent identifier for the package. */
	identifier_perm?: string | null;
	/** Return a map of identifier field names and their values. */
	identifiers?: { [key: string]: string | null } | null;
	indexed?: boolean | null;
	is_cancellable?: boolean | null;
	is_copyable?: boolean | null;
	is_deleteable?: boolean | null;
	is_downloadable?: boolean | null;
	is_hidden?: boolean | null;
	is_moveable?: boolean | null;
	is_quarantinable?: boolean | null;
	is_quarantined?: boolean | null;
	is_resyncable?: boolean | null;
	/** Deprecated. Whether the package can be scanned for vulnerabilities. */
	is_security_scannable?: boolean | null;
	is_sync_awaiting?: boolean | null;
	is_sync_completed?: boolean | null;
	is_sync_failed?: boolean | null;
	is_sync_in_flight?: boolean | null;
	is_sync_in_progress?: boolean | null;
	/** The license of this package. */
	license?: string | null;
	/** The name of this package. */
	name?: string | null;
	namespace?: string | null;
	namespace_url?: string | null;
	num_files?: number | null;
	origin_repository?: string | null;
	origin_repository_url?: string | null;
	/** Whether the package's SPDX license is OSI-approved. */
	osi_approved?: boolean | null;
	/** The type of package contents. */
	package_type?: number | null;
	/** Whether or not the package has violated any policy. */
	policy_violated?: boolean | null;
	/** The raw license string. */
	raw_license?: string | null;
	/** The release of the package version (if any). */
	release?: string | null;
	/** The release notes for this package (if any). */
	release_notes?: string | null;
	repository?: string | null;
	repository_url?: string | null;
	/** Deprecated. The datetime the security scanning was completed. */
	security_scan_completed_at?: string | null;
	/** Deprecated. The datetime the security scanning was started. */
	security_scan_started_at?: string | null;
	/** Deprecated. The status of security scanning for the package. */
	security_scan_status?: string | null;
	/** Deprecated. The datetime the security scanning status was updated. */
	security_scan_status_updated_at?: string | null;
	self_html_url?: string | null;
	self_url?: string | null;
	self_webapp_url?: string | null;
	signature_url?: string | null;
	/** The calculated size of the package. */
	size?: number | null;
	/** The public unique identifier for the package. */
	slug?: string | null;
	slug_perm?: string | null;
	/** The SPDX license identifier for this package. */
	spdx_license?: string | null;
	/** The synchronisation (in progress) stage of the package. */
	stage?: number | null;
	stage_str?: string | null;
	/** The datetime the package stage was updated at. */
	stage_updated_at?: string | null;
	/** The synchronisation status of the package. */
	status?: number | null;
	/** A textual description for the synchronous status reason (if any */
	status_reason?: string | null;
	status_str?: string | null;
	/** The datetime the package status was updated at. */
	status_updated_at?: string | null;
	status_url?: string | null;
	/** Absolute store path for the package, including store hash and name. */
	store_path?: string | null;
	subtype?: string | null;
	/** A one-liner synopsis of this package. */
	summary?: string | null;
	/** The datetime the package sync was finished at. */
	sync_finished_at?: string | null;
	/** Synchronisation progress (from 0-100) */
	sync_progress?: number | null;
	tags_automatic?: CloudsmithTags | null;
	tags_immutable?: CloudsmithTags | null;
	/** All static tags on the package, grouped by context. Static tags are derived from the package's properties at request time and carry a 'context' (rather than a tag type). Includes format-specific badges and the package's architecture, subtype, and extension. */
	tags_static?: { [key: string]: Array<string> } | null;
	type_display?: string | null;
	/** The date this package was uploaded. */
	uploaded_at?: string | null;
	uploader?: string | null;
	uploader_url?: string | null;
	/** The raw version for this package. */
	version?: string | null;
	version_orig?: string | null;
	/** Deprecated. The URL of the package's vulnerability scan results. */
	vulnerability_scan_results_url?: string | null;
};

export type CloudsmithHelmUpstream = {
	/** The authentication mode to use when accessing this upstream. */
	auth_mode?: string | null;
	/** Secret to provide with requests to upstream. */
	auth_secret?: string | null;
	/** Username to provide with requests to upstream. */
	auth_username?: string | null;
	/** Whether the upstream is available for use. */
	available?: boolean | null;
	/** Whether the upstream can be reindexed. */
	can_reindex?: boolean | null;
	/** The datetime the upstream source was created. */
	created_at?: string | null;
	disable_reason?: string | null;
	/** Human-readable explanation of why this upstream is disabled */
	disable_reason_text?: string | null;
	/** The key for extra header #1 to send to upstream. */
	extra_header_1?: string | null;
	/** The key for extra header #2 to send to upstream. */
	extra_header_2?: string | null;
	/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
	extra_value_1?: string | null;
	/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
	extra_value_2?: string | null;
	/** Whether the upstream has failed signature verification. */
	has_failed_signature_verification?: boolean | null;
	/** The number of packages available in this upstream source */
	index_package_count?: number | null;
	/** The current indexing status of this upstream source */
	index_status?: string | null;
	/** Whether or not this upstream is active and ready for requests. */
	is_active?: boolean | null;
	/** The last time this upstream source was indexed */
	last_indexed?: string | null;
	/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
	mode?: string | null;
	/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
	name?: string | null;
	/** When true, this upstream source is pending validation. */
	pending_validation?: boolean | null;
	/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
	priority?: number | null;
	slug_perm?: string | null;
	updated_at?: string | null;
	/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
	upstream_url?: string | null;
	/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
	verify_ssl?: boolean | null;
};

export type CloudsmithHexPackageUpload = {
	architectures?: Array<CloudsmithArchitecture> | null;
	cdn_url?: string | null;
	checksum_md5?: string | null;
	checksum_sha1?: string | null;
	checksum_sha256?: string | null;
	checksum_sha512?: string | null;
	/** A checksum of all of the package's dependencies. */
	dependencies_checksum_md5?: string | null;
	dependencies_url?: string | null;
	/** A textual description of this package. */
	description?: string | null;
	display_name?: string | null;
	/** Where the package originated, for example: 'upstream' (proxied/cached from a configured upstream), 'connected_repository' (blended in from a connected target repository), or 'manual_upload' (uploaded directly to Cloudsmith). */
	display_source?: string | null;
	distro?: CloudsmithDistribution | null;
	distro_version?: CloudsmithDistributionVersion | null;
	downloads?: number | null;
	/** The epoch of the package version (if any). */
	epoch?: number | null;
	extension?: string | null;
	filename?: string | null;
	files?: Array<CloudsmithPackageFile> | null;
	format?: string | null;
	format_url?: string | null;
	/** Amount of storage that will be freed if this package is deleted */
	freeable_storage?: number | null;
	fully_qualified_name?: string | null;
	/** Unique and permanent identifier for the package. */
	identifier_perm?: string | null;
	/** Return a map of identifier field names and their values. */
	identifiers?: { [key: string]: string | null } | null;
	indexed?: boolean | null;
	is_cancellable?: boolean | null;
	is_copyable?: boolean | null;
	is_deleteable?: boolean | null;
	is_downloadable?: boolean | null;
	is_hidden?: boolean | null;
	is_moveable?: boolean | null;
	is_quarantinable?: boolean | null;
	is_quarantined?: boolean | null;
	is_resyncable?: boolean | null;
	/** Deprecated. Whether the package can be scanned for vulnerabilities. */
	is_security_scannable?: boolean | null;
	is_sync_awaiting?: boolean | null;
	is_sync_completed?: boolean | null;
	is_sync_failed?: boolean | null;
	is_sync_in_flight?: boolean | null;
	is_sync_in_progress?: boolean | null;
	/** The license of this package. */
	license?: string | null;
	/** The name of this package. */
	name?: string | null;
	namespace?: string | null;
	namespace_url?: string | null;
	num_files?: number | null;
	origin_repository?: string | null;
	origin_repository_url?: string | null;
	/** Whether the package's SPDX license is OSI-approved. */
	osi_approved?: boolean | null;
	/** The type of package contents. */
	package_type?: number | null;
	/** Whether or not the package has violated any policy. */
	policy_violated?: boolean | null;
	/** The raw license string. */
	raw_license?: string | null;
	/** The release of the package version (if any). */
	release?: string | null;
	/** The release notes for this package (if any). */
	release_notes?: string | null;
	repository?: string | null;
	repository_url?: string | null;
	/** Deprecated. The datetime the security scanning was completed. */
	security_scan_completed_at?: string | null;
	/** Deprecated. The datetime the security scanning was started. */
	security_scan_started_at?: string | null;
	/** Deprecated. The status of security scanning for the package. */
	security_scan_status?: string | null;
	/** Deprecated. The datetime the security scanning status was updated. */
	security_scan_status_updated_at?: string | null;
	self_html_url?: string | null;
	self_url?: string | null;
	self_webapp_url?: string | null;
	signature_url?: string | null;
	/** The calculated size of the package. */
	size?: number | null;
	/** The public unique identifier for the package. */
	slug?: string | null;
	slug_perm?: string | null;
	/** The SPDX license identifier for this package. */
	spdx_license?: string | null;
	/** The synchronisation (in progress) stage of the package. */
	stage?: number | null;
	stage_str?: string | null;
	/** The datetime the package stage was updated at. */
	stage_updated_at?: string | null;
	/** The synchronisation status of the package. */
	status?: number | null;
	/** A textual description for the synchronous status reason (if any */
	status_reason?: string | null;
	status_str?: string | null;
	/** The datetime the package status was updated at. */
	status_updated_at?: string | null;
	status_url?: string | null;
	/** Absolute store path for the package, including store hash and name. */
	store_path?: string | null;
	subtype?: string | null;
	/** A one-liner synopsis of this package. */
	summary?: string | null;
	/** The datetime the package sync was finished at. */
	sync_finished_at?: string | null;
	/** Synchronisation progress (from 0-100) */
	sync_progress?: number | null;
	tags_automatic?: CloudsmithTags | null;
	tags_immutable?: CloudsmithTags | null;
	/** All static tags on the package, grouped by context. Static tags are derived from the package's properties at request time and carry a 'context' (rather than a tag type). Includes format-specific badges and the package's architecture, subtype, and extension. */
	tags_static?: { [key: string]: Array<string> } | null;
	type_display?: string | null;
	/** The date this package was uploaded. */
	uploaded_at?: string | null;
	uploader?: string | null;
	uploader_url?: string | null;
	/** The raw version for this package. */
	version?: string | null;
	version_orig?: string | null;
	/** Deprecated. The URL of the package's vulnerability scan results. */
	vulnerability_scan_results_url?: string | null;
};

export type CloudsmithHexUpstream = {
	/** The authentication mode to use when accessing this upstream. */
	auth_mode?: string | null;
	/** Secret to provide with requests to upstream. */
	auth_secret?: string | null;
	/** Username to provide with requests to upstream. */
	auth_username?: string | null;
	/** Whether the upstream is available for use. */
	available?: boolean | null;
	/** Whether the upstream can be reindexed. */
	can_reindex?: boolean | null;
	/** The datetime the upstream source was created. */
	created_at?: string | null;
	disable_reason?: string | null;
	/** Human-readable explanation of why this upstream is disabled */
	disable_reason_text?: string | null;
	/** The key for extra header #1 to send to upstream. */
	extra_header_1?: string | null;
	/** The key for extra header #2 to send to upstream. */
	extra_header_2?: string | null;
	/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
	extra_value_1?: string | null;
	/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
	extra_value_2?: string | null;
	/** Whether the upstream has failed signature verification. */
	has_failed_signature_verification?: boolean | null;
	/** The number of packages available in this upstream source */
	index_package_count?: number | null;
	/** The current indexing status of this upstream source */
	index_status?: string | null;
	/** Whether or not this upstream is active and ready for requests. */
	is_active?: boolean | null;
	/** The last time this upstream source was indexed */
	last_indexed?: string | null;
	/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
	mode?: string | null;
	/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
	name?: string | null;
	/** When true, this upstream source is pending validation. */
	pending_validation?: boolean | null;
	/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
	priority?: number | null;
	slug_perm?: string | null;
	updated_at?: string | null;
	/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
	upstream_url?: string | null;
	/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
	verify_ssl?: boolean | null;
};

export type CloudsmithHistory = {
	days?: number | null;
	display?: CloudsmithHistoryFieldset | null;
	end?: string | null;
	plan?: string | null;
	raw?: CloudsmithHistoryFieldsetRaw | null;
	start?: string | null;
};

export type CloudsmithHistoryFieldset = {
	downloaded?: CloudsmithUsage | null;
	storage_used?: CloudsmithStorageUsage | null;
	uploaded?: CloudsmithUsage | null;
};

export type CloudsmithHistoryFieldsetRaw = {
	downloaded?: CloudsmithUsageRaw | null;
	storage_used?: CloudsmithStorageUsageRaw | null;
	uploaded?: CloudsmithUsageRaw | null;
};

export type CloudsmithHuggingfacePackageUpload = {
	architectures?: Array<CloudsmithArchitecture> | null;
	cdn_url?: string | null;
	checksum_md5?: string | null;
	checksum_sha1?: string | null;
	checksum_sha256?: string | null;
	checksum_sha512?: string | null;
	/** A checksum of all of the package's dependencies. */
	dependencies_checksum_md5?: string | null;
	dependencies_url?: string | null;
	/** A textual description of this package. */
	description?: string | null;
	display_name?: string | null;
	/** Where the package originated, for example: 'upstream' (proxied/cached from a configured upstream), 'connected_repository' (blended in from a connected target repository), or 'manual_upload' (uploaded directly to Cloudsmith). */
	display_source?: string | null;
	distro?: CloudsmithDistribution | null;
	distro_version?: CloudsmithDistributionVersion | null;
	downloads?: number | null;
	/** The epoch of the package version (if any). */
	epoch?: number | null;
	extension?: string | null;
	filename?: string | null;
	files?: Array<CloudsmithPackageFile> | null;
	format?: string | null;
	format_url?: string | null;
	/** Amount of storage that will be freed if this package is deleted */
	freeable_storage?: number | null;
	fully_qualified_name?: string | null;
	/** Unique and permanent identifier for the package. */
	identifier_perm?: string | null;
	/** Return a map of identifier field names and their values. */
	identifiers?: { [key: string]: string | null } | null;
	indexed?: boolean | null;
	is_cancellable?: boolean | null;
	is_copyable?: boolean | null;
	is_deleteable?: boolean | null;
	is_downloadable?: boolean | null;
	is_hidden?: boolean | null;
	is_moveable?: boolean | null;
	is_quarantinable?: boolean | null;
	is_quarantined?: boolean | null;
	is_resyncable?: boolean | null;
	/** Deprecated. Whether the package can be scanned for vulnerabilities. */
	is_security_scannable?: boolean | null;
	is_sync_awaiting?: boolean | null;
	is_sync_completed?: boolean | null;
	is_sync_failed?: boolean | null;
	is_sync_in_flight?: boolean | null;
	is_sync_in_progress?: boolean | null;
	/** The license of this package. */
	license?: string | null;
	/** The name of this package. */
	name?: string | null;
	namespace?: string | null;
	namespace_url?: string | null;
	num_files?: number | null;
	origin_repository?: string | null;
	origin_repository_url?: string | null;
	/** Whether the package's SPDX license is OSI-approved. */
	osi_approved?: boolean | null;
	/** The type of package contents. */
	package_type?: number | null;
	/** Whether or not the package has violated any policy. */
	policy_violated?: boolean | null;
	/** The raw license string. */
	raw_license?: string | null;
	/** The release of the package version (if any). */
	release?: string | null;
	/** The release notes for this package (if any). */
	release_notes?: string | null;
	repository?: string | null;
	repository_url?: string | null;
	/** Deprecated. The datetime the security scanning was completed. */
	security_scan_completed_at?: string | null;
	/** Deprecated. The datetime the security scanning was started. */
	security_scan_started_at?: string | null;
	/** Deprecated. The status of security scanning for the package. */
	security_scan_status?: string | null;
	/** Deprecated. The datetime the security scanning status was updated. */
	security_scan_status_updated_at?: string | null;
	self_html_url?: string | null;
	self_url?: string | null;
	self_webapp_url?: string | null;
	signature_url?: string | null;
	/** The calculated size of the package. */
	size?: number | null;
	/** The public unique identifier for the package. */
	slug?: string | null;
	slug_perm?: string | null;
	/** The SPDX license identifier for this package. */
	spdx_license?: string | null;
	/** The synchronisation (in progress) stage of the package. */
	stage?: number | null;
	stage_str?: string | null;
	/** The datetime the package stage was updated at. */
	stage_updated_at?: string | null;
	/** The synchronisation status of the package. */
	status?: number | null;
	/** A textual description for the synchronous status reason (if any */
	status_reason?: string | null;
	status_str?: string | null;
	/** The datetime the package status was updated at. */
	status_updated_at?: string | null;
	status_url?: string | null;
	/** Absolute store path for the package, including store hash and name. */
	store_path?: string | null;
	subtype?: string | null;
	/** A one-liner synopsis of this package. */
	summary?: string | null;
	/** The datetime the package sync was finished at. */
	sync_finished_at?: string | null;
	/** Synchronisation progress (from 0-100) */
	sync_progress?: number | null;
	tags_automatic?: CloudsmithTags | null;
	tags_immutable?: CloudsmithTags | null;
	/** All static tags on the package, grouped by context. Static tags are derived from the package's properties at request time and carry a 'context' (rather than a tag type). Includes format-specific badges and the package's architecture, subtype, and extension. */
	tags_static?: { [key: string]: Array<string> } | null;
	type_display?: string | null;
	/** The date this package was uploaded. */
	uploaded_at?: string | null;
	uploader?: string | null;
	uploader_url?: string | null;
	/** The raw version for this package. */
	version?: string | null;
	version_orig?: string | null;
	/** Deprecated. The URL of the package's vulnerability scan results. */
	vulnerability_scan_results_url?: string | null;
};

export type CloudsmithHuggingfaceUpstream = {
	/** The authentication mode to use when accessing this upstream. */
	auth_mode?: string | null;
	/** Secret to provide with requests to upstream. */
	auth_secret?: string | null;
	/** Username to provide with requests to upstream. */
	auth_username?: string | null;
	/** Whether the upstream is available for use. */
	available?: boolean | null;
	/** Whether the upstream can be reindexed. */
	can_reindex?: boolean | null;
	/** The datetime the upstream source was created. */
	created_at?: string | null;
	disable_reason?: string | null;
	/** Human-readable explanation of why this upstream is disabled */
	disable_reason_text?: string | null;
	/** The key for extra header #1 to send to upstream. */
	extra_header_1?: string | null;
	/** The key for extra header #2 to send to upstream. */
	extra_header_2?: string | null;
	/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
	extra_value_1?: string | null;
	/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
	extra_value_2?: string | null;
	/** Whether the upstream has failed signature verification. */
	has_failed_signature_verification?: boolean | null;
	/** The number of packages available in this upstream source */
	index_package_count?: number | null;
	/** The current indexing status of this upstream source */
	index_status?: string | null;
	/** Whether or not this upstream is active and ready for requests. */
	is_active?: boolean | null;
	/** The last time this upstream source was indexed */
	last_indexed?: string | null;
	/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
	mode?: string | null;
	/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
	name?: string | null;
	/** When true, this upstream source is pending validation. */
	pending_validation?: boolean | null;
	/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
	priority?: number | null;
	slug_perm?: string | null;
	updated_at?: string | null;
	/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
	upstream_url?: string | null;
	/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
	verify_ssl?: boolean | null;
};

/** * `NONE` - None * `OSS_EXACT` - OSS exact match * `OSS_FUZZY` - OSS fuzzy match * `PROPRIETARY` - Proprietary match * `UNKNOWN` - Unknown match * `CURATED` - Curated match */
export type CloudsmithLicenseMatchTypeEnum = string;

/** * `NONE` - None * `IGNORED` - Ignored * `PURCHASED` - Purchased */
export type CloudsmithLicenseOverrideEnum = string;

/** * `AUTOMATIC` - Automatically sourced * `MANUAL` - Manually sourced */
export type CloudsmithLicenseSourceEnum = string;

export type CloudsmithLuarocksPackageUpload = {
	architectures?: Array<CloudsmithArchitecture> | null;
	cdn_url?: string | null;
	checksum_md5?: string | null;
	checksum_sha1?: string | null;
	checksum_sha256?: string | null;
	checksum_sha512?: string | null;
	/** A checksum of all of the package's dependencies. */
	dependencies_checksum_md5?: string | null;
	dependencies_url?: string | null;
	/** A textual description of this package. */
	description?: string | null;
	display_name?: string | null;
	/** Where the package originated, for example: 'upstream' (proxied/cached from a configured upstream), 'connected_repository' (blended in from a connected target repository), or 'manual_upload' (uploaded directly to Cloudsmith). */
	display_source?: string | null;
	distro?: CloudsmithDistribution | null;
	distro_version?: CloudsmithDistributionVersion | null;
	downloads?: number | null;
	/** The epoch of the package version (if any). */
	epoch?: number | null;
	extension?: string | null;
	filename?: string | null;
	files?: Array<CloudsmithPackageFile> | null;
	format?: string | null;
	format_url?: string | null;
	/** Amount of storage that will be freed if this package is deleted */
	freeable_storage?: number | null;
	fully_qualified_name?: string | null;
	/** Unique and permanent identifier for the package. */
	identifier_perm?: string | null;
	/** Return a map of identifier field names and their values. */
	identifiers?: { [key: string]: string | null } | null;
	indexed?: boolean | null;
	is_cancellable?: boolean | null;
	is_copyable?: boolean | null;
	is_deleteable?: boolean | null;
	is_downloadable?: boolean | null;
	is_hidden?: boolean | null;
	is_moveable?: boolean | null;
	is_quarantinable?: boolean | null;
	is_quarantined?: boolean | null;
	is_resyncable?: boolean | null;
	/** Deprecated. Whether the package can be scanned for vulnerabilities. */
	is_security_scannable?: boolean | null;
	is_sync_awaiting?: boolean | null;
	is_sync_completed?: boolean | null;
	is_sync_failed?: boolean | null;
	is_sync_in_flight?: boolean | null;
	is_sync_in_progress?: boolean | null;
	/** The license of this package. */
	license?: string | null;
	/** The name of this package. */
	name?: string | null;
	namespace?: string | null;
	namespace_url?: string | null;
	num_files?: number | null;
	origin_repository?: string | null;
	origin_repository_url?: string | null;
	/** Whether the package's SPDX license is OSI-approved. */
	osi_approved?: boolean | null;
	/** The type of package contents. */
	package_type?: number | null;
	/** Whether or not the package has violated any policy. */
	policy_violated?: boolean | null;
	/** The raw license string. */
	raw_license?: string | null;
	/** The release of the package version (if any). */
	release?: string | null;
	/** The release notes for this package (if any). */
	release_notes?: string | null;
	repository?: string | null;
	repository_url?: string | null;
	/** Deprecated. The datetime the security scanning was completed. */
	security_scan_completed_at?: string | null;
	/** Deprecated. The datetime the security scanning was started. */
	security_scan_started_at?: string | null;
	/** Deprecated. The status of security scanning for the package. */
	security_scan_status?: string | null;
	/** Deprecated. The datetime the security scanning status was updated. */
	security_scan_status_updated_at?: string | null;
	self_html_url?: string | null;
	self_url?: string | null;
	self_webapp_url?: string | null;
	signature_url?: string | null;
	/** The calculated size of the package. */
	size?: number | null;
	/** The public unique identifier for the package. */
	slug?: string | null;
	slug_perm?: string | null;
	/** The SPDX license identifier for this package. */
	spdx_license?: string | null;
	/** The synchronisation (in progress) stage of the package. */
	stage?: number | null;
	stage_str?: string | null;
	/** The datetime the package stage was updated at. */
	stage_updated_at?: string | null;
	/** The synchronisation status of the package. */
	status?: number | null;
	/** A textual description for the synchronous status reason (if any */
	status_reason?: string | null;
	status_str?: string | null;
	/** The datetime the package status was updated at. */
	status_updated_at?: string | null;
	status_url?: string | null;
	/** Absolute store path for the package, including store hash and name. */
	store_path?: string | null;
	subtype?: string | null;
	/** A one-liner synopsis of this package. */
	summary?: string | null;
	/** The datetime the package sync was finished at. */
	sync_finished_at?: string | null;
	/** Synchronisation progress (from 0-100) */
	sync_progress?: number | null;
	tags_automatic?: CloudsmithTags | null;
	tags_immutable?: CloudsmithTags | null;
	/** All static tags on the package, grouped by context. Static tags are derived from the package's properties at request time and carry a 'context' (rather than a tag type). Includes format-specific badges and the package's architecture, subtype, and extension. */
	tags_static?: { [key: string]: Array<string> } | null;
	type_display?: string | null;
	/** The date this package was uploaded. */
	uploaded_at?: string | null;
	uploader?: string | null;
	uploader_url?: string | null;
	/** The raw version for this package. */
	version?: string | null;
	version_orig?: string | null;
	/** Deprecated. The URL of the package's vulnerability scan results. */
	vulnerability_scan_results_url?: string | null;
};

export type CloudsmithMavenPackageUpload = {
	architectures?: Array<CloudsmithArchitecture> | null;
	/** The ID of the artifact. */
	artifact_id?: string | null;
	cdn_url?: string | null;
	checksum_md5?: string | null;
	checksum_sha1?: string | null;
	checksum_sha256?: string | null;
	checksum_sha512?: string | null;
	/** A checksum of all of the package's dependencies. */
	dependencies_checksum_md5?: string | null;
	dependencies_url?: string | null;
	/** A textual description of this package. */
	description?: string | null;
	display_name?: string | null;
	/** Where the package originated, for example: 'upstream' (proxied/cached from a configured upstream), 'connected_repository' (blended in from a connected target repository), or 'manual_upload' (uploaded directly to Cloudsmith). */
	display_source?: string | null;
	distro?: CloudsmithDistribution | null;
	distro_version?: CloudsmithDistributionVersion | null;
	downloads?: number | null;
	/** The epoch of the package version (if any). */
	epoch?: number | null;
	extension?: string | null;
	filename?: string | null;
	files?: Array<CloudsmithPackageFile> | null;
	format?: string | null;
	format_url?: string | null;
	/** Amount of storage that will be freed if this package is deleted */
	freeable_storage?: number | null;
	fully_qualified_name?: string | null;
	/** Artifact's group ID. */
	group_id?: string | null;
	/** Unique and permanent identifier for the package. */
	identifier_perm?: string | null;
	/** Return a map of identifier field names and their values. */
	identifiers?: { [key: string]: string | null } | null;
	indexed?: boolean | null;
	is_cancellable?: boolean | null;
	is_copyable?: boolean | null;
	is_deleteable?: boolean | null;
	is_downloadable?: boolean | null;
	is_hidden?: boolean | null;
	is_moveable?: boolean | null;
	is_quarantinable?: boolean | null;
	is_quarantined?: boolean | null;
	is_resyncable?: boolean | null;
	/** Deprecated. Whether the package can be scanned for vulnerabilities. */
	is_security_scannable?: boolean | null;
	is_sync_awaiting?: boolean | null;
	is_sync_completed?: boolean | null;
	is_sync_failed?: boolean | null;
	is_sync_in_flight?: boolean | null;
	is_sync_in_progress?: boolean | null;
	/** The license of this package. */
	license?: string | null;
	/** The name of this package. */
	name?: string | null;
	namespace?: string | null;
	namespace_url?: string | null;
	num_files?: number | null;
	origin_repository?: string | null;
	origin_repository_url?: string | null;
	/** Whether the package's SPDX license is OSI-approved. */
	osi_approved?: boolean | null;
	/** The type of package contents. */
	package_type?: number | null;
	/** Artifact's Maven packaging type. */
	packaging?: string | null;
	/** Whether or not the package has violated any policy. */
	policy_violated?: boolean | null;
	/** The raw license string. */
	raw_license?: string | null;
	/** The release of the package version (if any). */
	release?: string | null;
	/** The release notes for this package (if any). */
	release_notes?: string | null;
	repository?: string | null;
	repository_url?: string | null;
	sbt_version?: string | null;
	scala_version?: string | null;
	/** Deprecated. The datetime the security scanning was completed. */
	security_scan_completed_at?: string | null;
	/** Deprecated. The datetime the security scanning was started. */
	security_scan_started_at?: string | null;
	/** Deprecated. The status of security scanning for the package. */
	security_scan_status?: string | null;
	/** Deprecated. The datetime the security scanning status was updated. */
	security_scan_status_updated_at?: string | null;
	self_html_url?: string | null;
	self_url?: string | null;
	self_webapp_url?: string | null;
	signature_url?: string | null;
	/** The calculated size of the package. */
	size?: number | null;
	/** The public unique identifier for the package. */
	slug?: string | null;
	slug_perm?: string | null;
	/** The SPDX license identifier for this package. */
	spdx_license?: string | null;
	/** The synchronisation (in progress) stage of the package. */
	stage?: number | null;
	stage_str?: string | null;
	/** The datetime the package stage was updated at. */
	stage_updated_at?: string | null;
	/** The synchronisation status of the package. */
	status?: number | null;
	/** A textual description for the synchronous status reason (if any */
	status_reason?: string | null;
	status_str?: string | null;
	/** The datetime the package status was updated at. */
	status_updated_at?: string | null;
	status_url?: string | null;
	/** Absolute store path for the package, including store hash and name. */
	store_path?: string | null;
	subtype?: string | null;
	/** A one-liner synopsis of this package. */
	summary?: string | null;
	/** The datetime the package sync was finished at. */
	sync_finished_at?: string | null;
	/** Synchronisation progress (from 0-100) */
	sync_progress?: number | null;
	tags_automatic?: CloudsmithTags | null;
	tags_immutable?: CloudsmithTags | null;
	/** All static tags on the package, grouped by context. Static tags are derived from the package's properties at request time and carry a 'context' (rather than a tag type). Includes format-specific badges and the package's architecture, subtype, and extension. */
	tags_static?: { [key: string]: Array<string> } | null;
	type_display?: string | null;
	/** The date this package was uploaded. */
	uploaded_at?: string | null;
	uploader?: string | null;
	uploader_url?: string | null;
	/** The raw version for this package. */
	version?: string | null;
	version_orig?: string | null;
	/** Deprecated. The URL of the package's vulnerability scan results. */
	vulnerability_scan_results_url?: string | null;
};

export type CloudsmithMavenUpstream = {
	/** The authentication mode to use when accessing this upstream. */
	auth_mode?: string | null;
	/** Secret to provide with requests to upstream. */
	auth_secret?: string | null;
	/** Username to provide with requests to upstream. */
	auth_username?: string | null;
	/** Whether the upstream is available for use. */
	available?: boolean | null;
	/** Whether the upstream can be reindexed. */
	can_reindex?: boolean | null;
	/** The datetime the upstream source was created. */
	created_at?: string | null;
	disable_reason?: string | null;
	/** Human-readable explanation of why this upstream is disabled */
	disable_reason_text?: string | null;
	/** The key for extra header #1 to send to upstream. */
	extra_header_1?: string | null;
	/** The key for extra header #2 to send to upstream. */
	extra_header_2?: string | null;
	/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
	extra_value_1?: string | null;
	/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
	extra_value_2?: string | null;
	gpg_key_fingerprint_short?: string | null;
	/** A public GPG key to associate with packages found on this upstream. When using the Cloudsmith setup script, this GPG key will be automatically imported on your deployment machines to allow upstream packages to validate and install. */
	gpg_key_inline?: string | null;
	/** When provided, Cloudsmith will fetch, validate, and associate a public GPG key found at the provided URL. When using the Cloudsmith setup script, this GPG key will be automatically imported on your deployment machines to allow upstream packages to validate and install. */
	gpg_key_url?: string | null;
	/** The GPG signature verification mode for this upstream. */
	gpg_verification?: string | null;
	/** Whether the upstream has failed signature verification. */
	has_failed_signature_verification?: boolean | null;
	/** The number of packages available in this upstream source */
	index_package_count?: number | null;
	/** The current indexing status of this upstream source */
	index_status?: string | null;
	/** Whether or not this upstream is active and ready for requests. */
	is_active?: boolean | null;
	/** The last time this upstream source was indexed */
	last_indexed?: string | null;
	/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
	mode?: string | null;
	/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
	name?: string | null;
	/** When true, this upstream source is pending validation. */
	pending_validation?: boolean | null;
	/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
	priority?: number | null;
	slug_perm?: string | null;
	/** Trust level allows for control of the visibility of upstream artifacts to native package managers. Where supported by formats, the default level (untrusted) is recommended for all upstreams, and helps to safeguard against common dependency confusion attack vectors. */
	trust_level?: string | null;
	updated_at?: string | null;
	/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
	upstream_url?: string | null;
	/** The signature verification status for this upstream. */
	verification_status?: string | null;
	/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
	verify_ssl?: boolean | null;
};

export type CloudsmithMcpPackageUpload = {
	architectures?: Array<CloudsmithArchitecture> | null;
	cdn_url?: string | null;
	checksum_md5?: string | null;
	checksum_sha1?: string | null;
	checksum_sha256?: string | null;
	checksum_sha512?: string | null;
	/** A checksum of all of the package's dependencies. */
	dependencies_checksum_md5?: string | null;
	dependencies_url?: string | null;
	/** A textual description of this package. */
	description?: string | null;
	display_name?: string | null;
	/** Where the package originated, for example: 'upstream' (proxied/cached from a configured upstream), 'connected_repository' (blended in from a connected target repository), or 'manual_upload' (uploaded directly to Cloudsmith). */
	display_source?: string | null;
	distro?: CloudsmithDistribution | null;
	distro_version?: CloudsmithDistributionVersion | null;
	downloads?: number | null;
	/** The epoch of the package version (if any). */
	epoch?: number | null;
	extension?: string | null;
	filename?: string | null;
	files?: Array<CloudsmithPackageFile> | null;
	format?: string | null;
	format_url?: string | null;
	/** Amount of storage that will be freed if this package is deleted */
	freeable_storage?: number | null;
	fully_qualified_name?: string | null;
	/** Unique and permanent identifier for the package. */
	identifier_perm?: string | null;
	/** Return a map of identifier field names and their values. */
	identifiers?: { [key: string]: string | null } | null;
	indexed?: boolean | null;
	is_cancellable?: boolean | null;
	is_copyable?: boolean | null;
	is_deleteable?: boolean | null;
	is_downloadable?: boolean | null;
	is_hidden?: boolean | null;
	is_moveable?: boolean | null;
	is_quarantinable?: boolean | null;
	is_quarantined?: boolean | null;
	is_resyncable?: boolean | null;
	/** Deprecated. Whether the package can be scanned for vulnerabilities. */
	is_security_scannable?: boolean | null;
	is_sync_awaiting?: boolean | null;
	is_sync_completed?: boolean | null;
	is_sync_failed?: boolean | null;
	is_sync_in_flight?: boolean | null;
	is_sync_in_progress?: boolean | null;
	/** The license of this package. */
	license?: string | null;
	/** The name of this package. */
	name?: string | null;
	namespace?: string | null;
	namespace_url?: string | null;
	num_files?: number | null;
	origin_repository?: string | null;
	origin_repository_url?: string | null;
	/** Whether the package's SPDX license is OSI-approved. */
	osi_approved?: boolean | null;
	/** The type of package contents. */
	package_type?: number | null;
	/** Whether or not the package has violated any policy. */
	policy_violated?: boolean | null;
	/** The raw license string. */
	raw_license?: string | null;
	/** The release of the package version (if any). */
	release?: string | null;
	/** The release notes for this package (if any). */
	release_notes?: string | null;
	repository?: string | null;
	repository_url?: string | null;
	/** Deprecated. The datetime the security scanning was completed. */
	security_scan_completed_at?: string | null;
	/** Deprecated. The datetime the security scanning was started. */
	security_scan_started_at?: string | null;
	/** Deprecated. The status of security scanning for the package. */
	security_scan_status?: string | null;
	/** Deprecated. The datetime the security scanning status was updated. */
	security_scan_status_updated_at?: string | null;
	self_html_url?: string | null;
	self_url?: string | null;
	self_webapp_url?: string | null;
	signature_url?: string | null;
	/** The calculated size of the package. */
	size?: number | null;
	/** The public unique identifier for the package. */
	slug?: string | null;
	slug_perm?: string | null;
	/** The SPDX license identifier for this package. */
	spdx_license?: string | null;
	/** The synchronisation (in progress) stage of the package. */
	stage?: number | null;
	stage_str?: string | null;
	/** The datetime the package stage was updated at. */
	stage_updated_at?: string | null;
	/** The synchronisation status of the package. */
	status?: number | null;
	/** A textual description for the synchronous status reason (if any */
	status_reason?: string | null;
	status_str?: string | null;
	/** The datetime the package status was updated at. */
	status_updated_at?: string | null;
	status_url?: string | null;
	/** Absolute store path for the package, including store hash and name. */
	store_path?: string | null;
	subtype?: string | null;
	/** A one-liner synopsis of this package. */
	summary?: string | null;
	/** The datetime the package sync was finished at. */
	sync_finished_at?: string | null;
	/** Synchronisation progress (from 0-100) */
	sync_progress?: number | null;
	tags_automatic?: CloudsmithTags | null;
	tags_immutable?: CloudsmithTags | null;
	/** All static tags on the package, grouped by context. Static tags are derived from the package's properties at request time and carry a 'context' (rather than a tag type). Includes format-specific badges and the package's architecture, subtype, and extension. */
	tags_static?: { [key: string]: Array<string> } | null;
	type_display?: string | null;
	/** The date this package was uploaded. */
	uploaded_at?: string | null;
	uploader?: string | null;
	uploader_url?: string | null;
	/** The raw version for this package. */
	version?: string | null;
	version_orig?: string | null;
	/** Deprecated. The URL of the package's vulnerability scan results. */
	vulnerability_scan_results_url?: string | null;
};

export type CloudsmithMemberTeams = {
	name?: string | null;
	role?: string | null;
	slug?: string | null;
};

export type CloudsmithNamespace = {
	name?: string | null;
	slug?: string | null;
	slug_perm?: string | null;
	type_name?: string | null;
};

export type CloudsmithNamespaceAuditLog = {
	actor?: string | null;
	actor_ip_address?: string | null;
	actor_kind?: string | null;
	actor_location?: CloudsmithGeoIpLocation | null;
	actor_slug_perm?: string | null;
	actor_url?: string | null;
	context?: string | null;
	event?: string | null;
	event_at?: string | null;
	object?: string | null;
	object_kind?: string | null;
	object_slug_perm?: string | null;
	target?: string | null;
	target_kind?: string | null;
	target_slug_perm?: string | null;
	uuid?: string | null;
};

export type CloudsmithNestedLicensePolicy = {
	allow_unknown_licenses?: boolean | null;
	created_at?: string | null;
	description?: string | null;
	name?: string | null;
	on_violation_quarantine?: boolean | null;
	package_query_string?: string | null;
	slug_perm?: string | null;
	spdx_identifiers?: Array<string> | null;
	updated_at?: string | null;
	url?: string | null;
};

export type CloudsmithNestedVulnerabilityPolicy = {
	/** Denotes whether vulnerabilities detected by a security scan with an unknown severity are permitted by this policy. */
	allow_unknown_severity?: boolean | null;
	created_at?: string | null;
	description?: string | null;
	min_severity?: string | null;
	name?: string | null;
	on_violation_quarantine?: boolean | null;
	package_query_string?: string | null;
	slug_perm?: string | null;
	updated_at?: string | null;
	url?: string | null;
};

export type CloudsmithNestedVulnerabilityScanResults = {
	/** The time this scan result was stored. */
	created_at?: string | null;
	/** Do the results contain any known vulnerabilities? */
	has_vulnerabilities?: boolean | null;
	identifier?: string | null;
	max_severity?: string | null;
	num_vulnerabilities?: number | null;
	/** Deprecated (23-05-15): Please use 'identifier' instead. Previously: A monotonically increasing number that identified a scan within a repository. */
	scan_id?: number | null;
	url?: string | null;
};

export type CloudsmithNixPackageUpload = {
	architectures?: Array<CloudsmithArchitecture> | null;
	cdn_url?: string | null;
	checksum_md5?: string | null;
	checksum_sha1?: string | null;
	checksum_sha256?: string | null;
	checksum_sha512?: string | null;
	/** A checksum of all of the package's dependencies. */
	dependencies_checksum_md5?: string | null;
	dependencies_url?: string | null;
	/** A textual description of this package. */
	description?: string | null;
	display_name?: string | null;
	/** Where the package originated, for example: 'upstream' (proxied/cached from a configured upstream), 'connected_repository' (blended in from a connected target repository), or 'manual_upload' (uploaded directly to Cloudsmith). */
	display_source?: string | null;
	distro?: CloudsmithDistribution | null;
	distro_version?: CloudsmithDistributionVersion | null;
	downloads?: number | null;
	/** The epoch of the package version (if any). */
	epoch?: number | null;
	extension?: string | null;
	filename?: string | null;
	files?: Array<CloudsmithPackageFile> | null;
	format?: string | null;
	format_url?: string | null;
	/** Amount of storage that will be freed if this package is deleted */
	freeable_storage?: number | null;
	fully_qualified_name?: string | null;
	/** Unique and permanent identifier for the package. */
	identifier_perm?: string | null;
	/** Return a map of identifier field names and their values. */
	identifiers?: { [key: string]: string | null } | null;
	indexed?: boolean | null;
	is_cancellable?: boolean | null;
	is_copyable?: boolean | null;
	is_deleteable?: boolean | null;
	is_downloadable?: boolean | null;
	is_hidden?: boolean | null;
	is_moveable?: boolean | null;
	is_quarantinable?: boolean | null;
	is_quarantined?: boolean | null;
	is_resyncable?: boolean | null;
	/** Deprecated. Whether the package can be scanned for vulnerabilities. */
	is_security_scannable?: boolean | null;
	is_sync_awaiting?: boolean | null;
	is_sync_completed?: boolean | null;
	is_sync_failed?: boolean | null;
	is_sync_in_flight?: boolean | null;
	is_sync_in_progress?: boolean | null;
	/** The license of this package. */
	license?: string | null;
	/** The name of this package. */
	name?: string | null;
	namespace?: string | null;
	namespace_url?: string | null;
	num_files?: number | null;
	origin_repository?: string | null;
	origin_repository_url?: string | null;
	/** Whether the package's SPDX license is OSI-approved. */
	osi_approved?: boolean | null;
	/** The type of package contents. */
	package_type?: number | null;
	/** Whether or not the package has violated any policy. */
	policy_violated?: boolean | null;
	/** The raw license string. */
	raw_license?: string | null;
	/** The release of the package version (if any). */
	release?: string | null;
	/** The release notes for this package (if any). */
	release_notes?: string | null;
	repository?: string | null;
	repository_url?: string | null;
	/** Deprecated. The datetime the security scanning was completed. */
	security_scan_completed_at?: string | null;
	/** Deprecated. The datetime the security scanning was started. */
	security_scan_started_at?: string | null;
	/** Deprecated. The status of security scanning for the package. */
	security_scan_status?: string | null;
	/** Deprecated. The datetime the security scanning status was updated. */
	security_scan_status_updated_at?: string | null;
	self_html_url?: string | null;
	self_url?: string | null;
	self_webapp_url?: string | null;
	signature_url?: string | null;
	/** The calculated size of the package. */
	size?: number | null;
	/** The public unique identifier for the package. */
	slug?: string | null;
	slug_perm?: string | null;
	/** The SPDX license identifier for this package. */
	spdx_license?: string | null;
	/** The synchronisation (in progress) stage of the package. */
	stage?: number | null;
	stage_str?: string | null;
	/** The datetime the package stage was updated at. */
	stage_updated_at?: string | null;
	/** The synchronisation status of the package. */
	status?: number | null;
	/** A textual description for the synchronous status reason (if any */
	status_reason?: string | null;
	status_str?: string | null;
	/** The datetime the package status was updated at. */
	status_updated_at?: string | null;
	status_url?: string | null;
	/** Absolute store path for the package, including store hash and name. */
	store_path?: string | null;
	subtype?: string | null;
	/** A one-liner synopsis of this package. */
	summary?: string | null;
	/** The datetime the package sync was finished at. */
	sync_finished_at?: string | null;
	/** Synchronisation progress (from 0-100) */
	sync_progress?: number | null;
	tags_automatic?: CloudsmithTags | null;
	tags_immutable?: CloudsmithTags | null;
	/** All static tags on the package, grouped by context. Static tags are derived from the package's properties at request time and carry a 'context' (rather than a tag type). Includes format-specific badges and the package's architecture, subtype, and extension. */
	tags_static?: { [key: string]: Array<string> } | null;
	type_display?: string | null;
	/** The date this package was uploaded. */
	uploaded_at?: string | null;
	uploader?: string | null;
	uploader_url?: string | null;
	/** The raw version for this package. */
	version?: string | null;
	version_orig?: string | null;
	/** Deprecated. The URL of the package's vulnerability scan results. */
	vulnerability_scan_results_url?: string | null;
};

export type CloudsmithNixUpstream = {
	/** The authentication mode to use when accessing this upstream. */
	auth_mode?: string | null;
	/** Secret to provide with requests to upstream. */
	auth_secret?: string | null;
	/** Username to provide with requests to upstream. */
	auth_username?: string | null;
	/** Whether the upstream is available for use. */
	available?: boolean | null;
	/** Whether the upstream can be reindexed. */
	can_reindex?: boolean | null;
	/** The datetime the upstream source was created. */
	created_at?: string | null;
	disable_reason?: string | null;
	/** Human-readable explanation of why this upstream is disabled */
	disable_reason_text?: string | null;
	/** The key for extra header #1 to send to upstream. */
	extra_header_1?: string | null;
	/** The key for extra header #2 to send to upstream. */
	extra_header_2?: string | null;
	/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
	extra_value_1?: string | null;
	/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
	extra_value_2?: string | null;
	/** Whether the upstream has failed signature verification. */
	has_failed_signature_verification?: boolean | null;
	/** The number of packages available in this upstream source */
	index_package_count?: number | null;
	/** The current indexing status of this upstream source */
	index_status?: string | null;
	/** Whether or not this upstream is active and ready for requests. */
	is_active?: boolean | null;
	/** The last time this upstream source was indexed */
	last_indexed?: string | null;
	/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
	mode?: string | null;
	/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
	name?: string | null;
	/** When true, this upstream source is pending validation. */
	pending_validation?: boolean | null;
	/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
	priority?: number | null;
	slug_perm?: string | null;
	updated_at?: string | null;
	/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
	upstream_url?: string | null;
	/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
	verify_ssl?: boolean | null;
};

export type CloudsmithNpmPackageUpload = {
	architectures?: Array<CloudsmithArchitecture> | null;
	cdn_url?: string | null;
	checksum_md5?: string | null;
	checksum_sha1?: string | null;
	checksum_sha256?: string | null;
	checksum_sha512?: string | null;
	/** A checksum of all of the package's dependencies. */
	dependencies_checksum_md5?: string | null;
	dependencies_url?: string | null;
	/** A textual description of this package. */
	description?: string | null;
	display_name?: string | null;
	/** Where the package originated, for example: 'upstream' (proxied/cached from a configured upstream), 'connected_repository' (blended in from a connected target repository), or 'manual_upload' (uploaded directly to Cloudsmith). */
	display_source?: string | null;
	distro?: CloudsmithDistribution | null;
	distro_version?: CloudsmithDistributionVersion | null;
	downloads?: number | null;
	/** The epoch of the package version (if any). */
	epoch?: number | null;
	extension?: string | null;
	filename?: string | null;
	files?: Array<CloudsmithPackageFile> | null;
	format?: string | null;
	format_url?: string | null;
	/** Amount of storage that will be freed if this package is deleted */
	freeable_storage?: number | null;
	fully_qualified_name?: string | null;
	/** Unique and permanent identifier for the package. */
	identifier_perm?: string | null;
	/** Return a map of identifier field names and their values. */
	identifiers?: { [key: string]: string | null } | null;
	indexed?: boolean | null;
	is_cancellable?: boolean | null;
	is_copyable?: boolean | null;
	is_deleteable?: boolean | null;
	is_downloadable?: boolean | null;
	is_hidden?: boolean | null;
	is_moveable?: boolean | null;
	is_quarantinable?: boolean | null;
	is_quarantined?: boolean | null;
	is_resyncable?: boolean | null;
	/** Deprecated. Whether the package can be scanned for vulnerabilities. */
	is_security_scannable?: boolean | null;
	is_sync_awaiting?: boolean | null;
	is_sync_completed?: boolean | null;
	is_sync_failed?: boolean | null;
	is_sync_in_flight?: boolean | null;
	is_sync_in_progress?: boolean | null;
	/** The license of this package. */
	license?: string | null;
	/** The name of this package. */
	name?: string | null;
	namespace?: string | null;
	namespace_url?: string | null;
	num_files?: number | null;
	origin_repository?: string | null;
	origin_repository_url?: string | null;
	/** Whether the package's SPDX license is OSI-approved. */
	osi_approved?: boolean | null;
	/** The type of package contents. */
	package_type?: number | null;
	/** Whether or not the package has violated any policy. */
	policy_violated?: boolean | null;
	/** The raw license string. */
	raw_license?: string | null;
	/** The release of the package version (if any). */
	release?: string | null;
	/** The release notes for this package (if any). */
	release_notes?: string | null;
	repository?: string | null;
	repository_url?: string | null;
	/** Deprecated. The datetime the security scanning was completed. */
	security_scan_completed_at?: string | null;
	/** Deprecated. The datetime the security scanning was started. */
	security_scan_started_at?: string | null;
	/** Deprecated. The status of security scanning for the package. */
	security_scan_status?: string | null;
	/** Deprecated. The datetime the security scanning status was updated. */
	security_scan_status_updated_at?: string | null;
	self_html_url?: string | null;
	self_url?: string | null;
	self_webapp_url?: string | null;
	signature_url?: string | null;
	/** The calculated size of the package. */
	size?: number | null;
	/** The public unique identifier for the package. */
	slug?: string | null;
	slug_perm?: string | null;
	/** The SPDX license identifier for this package. */
	spdx_license?: string | null;
	/** The synchronisation (in progress) stage of the package. */
	stage?: number | null;
	stage_str?: string | null;
	/** The datetime the package stage was updated at. */
	stage_updated_at?: string | null;
	/** The synchronisation status of the package. */
	status?: number | null;
	/** A textual description for the synchronous status reason (if any */
	status_reason?: string | null;
	status_str?: string | null;
	/** The datetime the package status was updated at. */
	status_updated_at?: string | null;
	status_url?: string | null;
	/** Absolute store path for the package, including store hash and name. */
	store_path?: string | null;
	subtype?: string | null;
	/** A one-liner synopsis of this package. */
	summary?: string | null;
	/** The datetime the package sync was finished at. */
	sync_finished_at?: string | null;
	/** Synchronisation progress (from 0-100) */
	sync_progress?: number | null;
	tags_automatic?: CloudsmithTags | null;
	tags_immutable?: CloudsmithTags | null;
	/** All static tags on the package, grouped by context. Static tags are derived from the package's properties at request time and carry a 'context' (rather than a tag type). Includes format-specific badges and the package's architecture, subtype, and extension. */
	tags_static?: { [key: string]: Array<string> } | null;
	type_display?: string | null;
	/** The date this package was uploaded. */
	uploaded_at?: string | null;
	uploader?: string | null;
	uploader_url?: string | null;
	/** The raw version for this package. */
	version?: string | null;
	version_orig?: string | null;
	/** Deprecated. The URL of the package's vulnerability scan results. */
	vulnerability_scan_results_url?: string | null;
};

export type CloudsmithNpmUpstream = {
	/** The authentication mode to use when accessing this upstream. */
	auth_mode?: string | null;
	/** Secret to provide with requests to upstream. */
	auth_secret?: string | null;
	/** Username to provide with requests to upstream. */
	auth_username?: string | null;
	/** Whether the upstream is available for use. */
	available?: boolean | null;
	/** Whether the upstream can be reindexed. */
	can_reindex?: boolean | null;
	/** The datetime the upstream source was created. */
	created_at?: string | null;
	disable_reason?: string | null;
	/** Human-readable explanation of why this upstream is disabled */
	disable_reason_text?: string | null;
	/** The key for extra header #1 to send to upstream. */
	extra_header_1?: string | null;
	/** The key for extra header #2 to send to upstream. */
	extra_header_2?: string | null;
	/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
	extra_value_1?: string | null;
	/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
	extra_value_2?: string | null;
	/** Whether the upstream has failed signature verification. */
	has_failed_signature_verification?: boolean | null;
	/** The number of packages available in this upstream source */
	index_package_count?: number | null;
	/** The current indexing status of this upstream source */
	index_status?: string | null;
	/** Whether or not this upstream is active and ready for requests. */
	is_active?: boolean | null;
	/** The last time this upstream source was indexed */
	last_indexed?: string | null;
	/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
	mode?: string | null;
	/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
	name?: string | null;
	/** When true, this upstream source is pending validation. */
	pending_validation?: boolean | null;
	/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
	priority?: number | null;
	slug_perm?: string | null;
	/** Trust level allows for control of the visibility of upstream artifacts to native package managers. Where supported by formats, the default level (untrusted) is recommended for all upstreams, and helps to safeguard against common dependency confusion attack vectors. */
	trust_level?: string | null;
	updated_at?: string | null;
	/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
	upstream_url?: string | null;
	/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
	verify_ssl?: boolean | null;
};

export type CloudsmithNugetPackageUpload = {
	architectures?: Array<CloudsmithArchitecture> | null;
	cdn_url?: string | null;
	checksum_md5?: string | null;
	checksum_sha1?: string | null;
	checksum_sha256?: string | null;
	checksum_sha512?: string | null;
	/** A checksum of all of the package's dependencies. */
	dependencies_checksum_md5?: string | null;
	dependencies_url?: string | null;
	/** A textual description of this package. */
	description?: string | null;
	display_name?: string | null;
	/** Where the package originated, for example: 'upstream' (proxied/cached from a configured upstream), 'connected_repository' (blended in from a connected target repository), or 'manual_upload' (uploaded directly to Cloudsmith). */
	display_source?: string | null;
	distro?: CloudsmithDistribution | null;
	distro_version?: CloudsmithDistributionVersion | null;
	downloads?: number | null;
	/** The epoch of the package version (if any). */
	epoch?: number | null;
	extension?: string | null;
	filename?: string | null;
	files?: Array<CloudsmithPackageFile> | null;
	format?: string | null;
	format_url?: string | null;
	/** Amount of storage that will be freed if this package is deleted */
	freeable_storage?: number | null;
	fully_qualified_name?: string | null;
	/** Unique and permanent identifier for the package. */
	identifier_perm?: string | null;
	/** Return a map of identifier field names and their values. */
	identifiers?: { [key: string]: string | null } | null;
	indexed?: boolean | null;
	is_cancellable?: boolean | null;
	is_copyable?: boolean | null;
	is_deleteable?: boolean | null;
	is_downloadable?: boolean | null;
	is_hidden?: boolean | null;
	is_moveable?: boolean | null;
	is_quarantinable?: boolean | null;
	is_quarantined?: boolean | null;
	is_resyncable?: boolean | null;
	/** Deprecated. Whether the package can be scanned for vulnerabilities. */
	is_security_scannable?: boolean | null;
	is_sync_awaiting?: boolean | null;
	is_sync_completed?: boolean | null;
	is_sync_failed?: boolean | null;
	is_sync_in_flight?: boolean | null;
	is_sync_in_progress?: boolean | null;
	/** The license of this package. */
	license?: string | null;
	/** The name of this package. */
	name?: string | null;
	namespace?: string | null;
	namespace_url?: string | null;
	num_files?: number | null;
	origin_repository?: string | null;
	origin_repository_url?: string | null;
	/** Whether the package's SPDX license is OSI-approved. */
	osi_approved?: boolean | null;
	/** The type of package contents. */
	package_type?: number | null;
	/** Whether or not the package has violated any policy. */
	policy_violated?: boolean | null;
	/** The raw license string. */
	raw_license?: string | null;
	/** The release of the package version (if any). */
	release?: string | null;
	/** The release notes for this package (if any). */
	release_notes?: string | null;
	repository?: string | null;
	repository_url?: string | null;
	/** Deprecated. The datetime the security scanning was completed. */
	security_scan_completed_at?: string | null;
	/** Deprecated. The datetime the security scanning was started. */
	security_scan_started_at?: string | null;
	/** Deprecated. The status of security scanning for the package. */
	security_scan_status?: string | null;
	/** Deprecated. The datetime the security scanning status was updated. */
	security_scan_status_updated_at?: string | null;
	self_html_url?: string | null;
	self_url?: string | null;
	self_webapp_url?: string | null;
	signature_url?: string | null;
	/** The calculated size of the package. */
	size?: number | null;
	/** The public unique identifier for the package. */
	slug?: string | null;
	slug_perm?: string | null;
	/** The SPDX license identifier for this package. */
	spdx_license?: string | null;
	/** The synchronisation (in progress) stage of the package. */
	stage?: number | null;
	stage_str?: string | null;
	/** The datetime the package stage was updated at. */
	stage_updated_at?: string | null;
	/** The synchronisation status of the package. */
	status?: number | null;
	/** A textual description for the synchronous status reason (if any */
	status_reason?: string | null;
	status_str?: string | null;
	/** The datetime the package status was updated at. */
	status_updated_at?: string | null;
	status_url?: string | null;
	/** Absolute store path for the package, including store hash and name. */
	store_path?: string | null;
	subtype?: string | null;
	/** A one-liner synopsis of this package. */
	summary?: string | null;
	/** The datetime the package sync was finished at. */
	sync_finished_at?: string | null;
	/** Synchronisation progress (from 0-100) */
	sync_progress?: number | null;
	tags_automatic?: CloudsmithTags | null;
	tags_immutable?: CloudsmithTags | null;
	/** All static tags on the package, grouped by context. Static tags are derived from the package's properties at request time and carry a 'context' (rather than a tag type). Includes format-specific badges and the package's architecture, subtype, and extension. */
	tags_static?: { [key: string]: Array<string> } | null;
	type_display?: string | null;
	/** The date this package was uploaded. */
	uploaded_at?: string | null;
	uploader?: string | null;
	uploader_url?: string | null;
	/** The raw version for this package. */
	version?: string | null;
	version_orig?: string | null;
	/** Deprecated. The URL of the package's vulnerability scan results. */
	vulnerability_scan_results_url?: string | null;
};

export type CloudsmithNugetUpstream = {
	/** The authentication mode to use when accessing this upstream. */
	auth_mode?: string | null;
	/** Secret to provide with requests to upstream. */
	auth_secret?: string | null;
	/** Username to provide with requests to upstream. */
	auth_username?: string | null;
	/** Whether the upstream is available for use. */
	available?: boolean | null;
	/** Whether the upstream can be reindexed. */
	can_reindex?: boolean | null;
	/** The datetime the upstream source was created. */
	created_at?: string | null;
	disable_reason?: string | null;
	/** Human-readable explanation of why this upstream is disabled */
	disable_reason_text?: string | null;
	/** The key for extra header #1 to send to upstream. */
	extra_header_1?: string | null;
	/** The key for extra header #2 to send to upstream. */
	extra_header_2?: string | null;
	/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
	extra_value_1?: string | null;
	/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
	extra_value_2?: string | null;
	/** Whether the upstream has failed signature verification. */
	has_failed_signature_verification?: boolean | null;
	/** The number of packages available in this upstream source */
	index_package_count?: number | null;
	/** The current indexing status of this upstream source */
	index_status?: string | null;
	/** Whether or not this upstream is active and ready for requests. */
	is_active?: boolean | null;
	/** The last time this upstream source was indexed */
	last_indexed?: string | null;
	/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
	mode?: string | null;
	/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
	name?: string | null;
	/** When true, this upstream source is pending validation. */
	pending_validation?: boolean | null;
	/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
	priority?: number | null;
	slug_perm?: string | null;
	updated_at?: string | null;
	/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
	upstream_url?: string | null;
	/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
	verify_ssl?: boolean | null;
};

export type CloudsmithOrganization = {
	country?: string | null;
	created_at?: string | null;
	/** The city/town/area your organization is based in. */
	location?: string | null;
	name?: string | null;
	slug?: string | null;
	slug_perm?: string | null;
	/** A short public descriptive for your organization. */
	tagline?: string | null;
};

export type CloudsmithOrganizationApiKeyRule = {
	created_at?: string | null;
	/** When enabled, API keys that violate the organization's rule will be replaced automatically. */
	enforce_refresh?: boolean | null;
	/** Whether this rule is currently active and enforced. */
	is_enabled?: boolean | null;
	/** The last time this rule was evaluated and applied by the expiry task. */
	last_applied_at?: string | null;
	/** The maximum permitted age of an API key for use in the organization. API keys older than this will no longer have access until they are refreshed. To disable the rule unset this value. */
	max_age_hours?: number | null;
	/** Specify which account types this rule applies to: all accounts (deprecated — prefer separate service/user rules), service accounts only, or user accounts only. */
	rule_type?: string | null;
	/** Human-readable identifier for the rule type. Automatically generated based on the rule type. */
	slug?: string | null;
	/** An auto-generated id that uniquely identifies the rule. */
	slug_perm?: string | null;
	updated_at?: string | null;
};

export type CloudsmithOrganizationCustomDomainNestedRepo = {
	/** A descriptive name for the repository. */
	name?: string | null;
	/** The slug identifies the repository in URIs. */
	slug?: string | null;
};

export type CloudsmithOrganizationCustomDomains = {
	/** The domain for a specific package format. */
	backend_kind?: number | null;
	created_at?: string | null;
	created_by?: number | null;
	/** The CNAME value to use to publish this domain publicly. */
	dns_alias_value?: string | null;
	/** The CNAME name to create to allow us to generate a TLS cert. */
	dns_cert_name?: string | null;
	/** The CNAME value to use to allow us to generate a TLS cert. */
	dns_cert_value?: string | null;
	/** The type for the custom domain. */
	domain_type?: number | null;
	/** If checked, the domain is enabled. */
	enabled?: boolean | null;
	host?: string | null;
	namespace?: number | null;
	/** If checked, this domain is the preferred/primary domain in the case that there are other overlapping domains (e.g. for the same repository, package format, etc.) */
	primary?: boolean | null;
	/** If checked, the domain root redirects to the repository. */
	redirect_root?: boolean | null;
	/** Where root requests should be redirected to if redirect_root is enabled. */
	redirect_root_url?: string | null;
	repository?: CloudsmithOrganizationCustomDomainNestedRepo | null;
	/** If checked, the domain applies to a specific repository only. */
	repository_only?: boolean | null;
	slug_perm?: string | null;
	/** If validated, the domain is ready for requests. */
	validated?: boolean | null;
	validated_at?: string | null;
};

export type CloudsmithOrganizationGroupSync = {
	idp_key?: string | null;
	idp_value?: string | null;
	role?: string | null;
	slug_perm?: string | null;
	team?: string | null;
};

export type CloudsmithOrganizationGroupSyncStatus = {
	saml_group_sync_status?: boolean | null;
};

export type CloudsmithOrganizationInvite = {
	/** The email of the user to be invited. */
	email?: string | null;
	expires_at?: string | null;
	inviter?: string | null;
	inviter_url?: string | null;
	org?: string | null;
	/** The role to be assigned to the invited user. */
	role?: string | null;
	slug_perm?: string | null;
	teams?: Array<CloudsmithOrganizationTeamInvite> | null;
	/** The slug of the user to be invited. */
	user?: string | null;
	user_url?: string | null;
};

export type CloudsmithOrganizationInviteExtend = {
	/** The email of the user to be invited. */
	email?: string | null;
	expires_at?: string | null;
	inviter?: string | null;
	inviter_url?: string | null;
	org?: string | null;
	/** The role to be assigned to the invited user. */
	role?: string | null;
	/** The slug_perm of the invite to be extended. */
	slug_perm?: string | null;
	teams?: Array<CloudsmithOrganizationTeamInvite> | null;
	/** The slug of the user to be invited. */
	user?: string | null;
	user_url?: string | null;
};

export type CloudsmithOrganizationMembership = {
	email?: string | null;
	has_two_factor?: boolean | null;
	is_active?: boolean | null;
	joined_at?: string | null;
	last_login_at?: string | null;
	last_login_method?: string | null;
	role?: string | null;
	teams?: Array<CloudsmithMemberTeams> | null;
	user?: string | null;
	user_id?: string | null;
	user_name?: string | null;
	user_url?: string | null;
	visibility?: string | null;
};

export type CloudsmithOrganizationMembershipRoleUpdate = {
	email?: string | null;
	has_two_factor?: boolean | null;
	joined_at?: string | null;
	last_login_at?: string | null;
	last_login_method?: string | null;
	role?: string | null;
	user?: string | null;
	user_id?: string | null;
	user_name?: string | null;
	user_url?: string | null;
	visibility?: string | null;
};

export type CloudsmithOrganizationMembershipVisibilityUpdate = {
	email?: string | null;
	has_two_factor?: boolean | null;
	joined_at?: string | null;
	last_login_at?: string | null;
	last_login_method?: string | null;
	role?: string | null;
	user?: string | null;
	user_id?: string | null;
	user_name?: string | null;
	user_url?: string | null;
	visibility?: string | null;
};

export type CloudsmithOrganizationPackageLicensePolicy = {
	allow_unknown_licenses?: boolean | null;
	created_at?: string | null;
	description?: string | null;
	name?: string | null;
	on_violation_quarantine?: boolean | null;
	package_query_string?: string | null;
	slug_perm?: string | null;
	spdx_identifiers?: Array<string> | null;
	updated_at?: string | null;
};

export type CloudsmithOrganizationPackageVulnerabilityPolicy = {
	/** Denotes whether vulnerabilities detected by a security scan with an unknown severity are permitted by this policy. */
	allow_unknown_severity?: boolean | null;
	created_at?: string | null;
	description?: string | null;
	min_severity?: string | null;
	name?: string | null;
	on_violation_quarantine?: boolean | null;
	package_query_string?: string | null;
	slug_perm?: string | null;
	updated_at?: string | null;
};

export type CloudsmithOrganizationSAMLAuth = {
	saml_auth_enabled?: boolean | null;
	saml_auth_enforced?: boolean | null;
	/** If configured, SAML metadata will be used as entered instead of retrieved from a remote URL. */
	saml_metadata_inline?: string | null;
	/** When configured, this inline SAML metadata is used instead of the legacy app SAML configuration when signing into the new Cloudsmith web application. */
	saml_metadata_inline_webapp?: string | null;
	/** If configured, SAML metadata be retrieved from a remote URL. */
	saml_metadata_url?: string | null;
	/** When configured, this SAML metadata URL is used instead of the legacy app SAML configuration when signing into the new Cloudsmith web application. */
	saml_metadata_url_webapp?: string | null;
};

export type CloudsmithOrganizationTeam = {
	/** A detailed description of the team. */
	description?: string | null;
	/** A descriptive name for the team. */
	name?: string | null;
	slug?: string | null;
	slug_perm?: string | null;
	visibility?: string | null;
};

export type CloudsmithOrganizationTeamInvite = {
	/** The role to be assigned to the invited user in the team. */
	role?: string | null;
	/** The team identifier (slug). */
	team?: string | null;
};

export type CloudsmithOrganizationTeamMembers = {
	/** The team members */
	members?: Array<CloudsmithOrganizationTeamServiceMember> | null;
};

/** The team members */
export type CloudsmithOrganizationTeamServiceMember = {
	role?: string | null;
	user?: string | null;
	user_kind?: string | null;
};

export type CloudsmithP2PackageUpload = {
	architectures?: Array<CloudsmithArchitecture> | null;
	cdn_url?: string | null;
	checksum_md5?: string | null;
	checksum_sha1?: string | null;
	checksum_sha256?: string | null;
	checksum_sha512?: string | null;
	/** A checksum of all of the package's dependencies. */
	dependencies_checksum_md5?: string | null;
	dependencies_url?: string | null;
	/** A textual description of this package. */
	description?: string | null;
	display_name?: string | null;
	/** Where the package originated, for example: 'upstream' (proxied/cached from a configured upstream), 'connected_repository' (blended in from a connected target repository), or 'manual_upload' (uploaded directly to Cloudsmith). */
	display_source?: string | null;
	distro?: CloudsmithDistribution | null;
	distro_version?: CloudsmithDistributionVersion | null;
	downloads?: number | null;
	/** The epoch of the package version (if any). */
	epoch?: number | null;
	extension?: string | null;
	filename?: string | null;
	files?: Array<CloudsmithPackageFile> | null;
	format?: string | null;
	format_url?: string | null;
	/** Amount of storage that will be freed if this package is deleted */
	freeable_storage?: number | null;
	fully_qualified_name?: string | null;
	/** Unique and permanent identifier for the package. */
	identifier_perm?: string | null;
	/** Return a map of identifier field names and their values. */
	identifiers?: { [key: string]: string | null } | null;
	indexed?: boolean | null;
	is_cancellable?: boolean | null;
	is_copyable?: boolean | null;
	is_deleteable?: boolean | null;
	is_downloadable?: boolean | null;
	is_hidden?: boolean | null;
	is_moveable?: boolean | null;
	is_quarantinable?: boolean | null;
	is_quarantined?: boolean | null;
	is_resyncable?: boolean | null;
	/** Deprecated. Whether the package can be scanned for vulnerabilities. */
	is_security_scannable?: boolean | null;
	is_sync_awaiting?: boolean | null;
	is_sync_completed?: boolean | null;
	is_sync_failed?: boolean | null;
	is_sync_in_flight?: boolean | null;
	is_sync_in_progress?: boolean | null;
	/** The license of this package. */
	license?: string | null;
	/** The name of this package. */
	name?: string | null;
	namespace?: string | null;
	namespace_url?: string | null;
	num_files?: number | null;
	origin_repository?: string | null;
	origin_repository_url?: string | null;
	/** Whether the package's SPDX license is OSI-approved. */
	osi_approved?: boolean | null;
	/** The type of package contents. */
	package_type?: number | null;
	/** Whether or not the package has violated any policy. */
	policy_violated?: boolean | null;
	/** The raw license string. */
	raw_license?: string | null;
	/** The release of the package version (if any). */
	release?: string | null;
	/** The release notes for this package (if any). */
	release_notes?: string | null;
	repository?: string | null;
	repository_url?: string | null;
	/** Deprecated. The datetime the security scanning was completed. */
	security_scan_completed_at?: string | null;
	/** Deprecated. The datetime the security scanning was started. */
	security_scan_started_at?: string | null;
	/** Deprecated. The status of security scanning for the package. */
	security_scan_status?: string | null;
	/** Deprecated. The datetime the security scanning status was updated. */
	security_scan_status_updated_at?: string | null;
	self_html_url?: string | null;
	self_url?: string | null;
	self_webapp_url?: string | null;
	signature_url?: string | null;
	/** The calculated size of the package. */
	size?: number | null;
	/** The public unique identifier for the package. */
	slug?: string | null;
	slug_perm?: string | null;
	/** The SPDX license identifier for this package. */
	spdx_license?: string | null;
	/** The synchronisation (in progress) stage of the package. */
	stage?: number | null;
	stage_str?: string | null;
	/** The datetime the package stage was updated at. */
	stage_updated_at?: string | null;
	/** The synchronisation status of the package. */
	status?: number | null;
	/** A textual description for the synchronous status reason (if any */
	status_reason?: string | null;
	status_str?: string | null;
	/** The datetime the package status was updated at. */
	status_updated_at?: string | null;
	status_url?: string | null;
	/** Absolute store path for the package, including store hash and name. */
	store_path?: string | null;
	subtype?: string | null;
	/** A one-liner synopsis of this package. */
	summary?: string | null;
	/** The datetime the package sync was finished at. */
	sync_finished_at?: string | null;
	/** Synchronisation progress (from 0-100) */
	sync_progress?: number | null;
	tags_automatic?: CloudsmithTags | null;
	tags_immutable?: CloudsmithTags | null;
	/** All static tags on the package, grouped by context. Static tags are derived from the package's properties at request time and carry a 'context' (rather than a tag type). Includes format-specific badges and the package's architecture, subtype, and extension. */
	tags_static?: { [key: string]: Array<string> } | null;
	type_display?: string | null;
	/** The date this package was uploaded. */
	uploaded_at?: string | null;
	uploader?: string | null;
	uploader_url?: string | null;
	/** The raw version for this package. */
	version?: string | null;
	version_orig?: string | null;
	/** Deprecated. The URL of the package's vulnerability scan results. */
	vulnerability_scan_results_url?: string | null;
};

export type CloudsmithPackage = {
	architectures?: Array<CloudsmithArchitecture> | null;
	cdn_url?: string | null;
	checksum_md5?: string | null;
	checksum_sha1?: string | null;
	checksum_sha256?: string | null;
	checksum_sha512?: string | null;
	/** A checksum of all of the package's dependencies. */
	dependencies_checksum_md5?: string | null;
	dependencies_url?: string | null;
	/** A textual description of this package. */
	description?: string | null;
	display_name?: string | null;
	/** Where the package originated, for example: 'upstream' (proxied/cached from a configured upstream), 'connected_repository' (blended in from a connected target repository), or 'manual_upload' (uploaded directly to Cloudsmith). */
	display_source?: string | null;
	distro?: CloudsmithDistribution | null;
	distro_version?: CloudsmithDistributionVersion | null;
	downloads?: number | null;
	/** The epoch of the package version (if any). */
	epoch?: number | null;
	extension?: string | null;
	filename?: string | null;
	/** Full path to the file, including filename e.g. bin/utils/tool.tar.gz */
	filepath?: string | null;
	files?: Array<CloudsmithPackageFile> | null;
	format?: string | null;
	format_url?: string | null;
	/** Amount of storage that will be freed if this package is deleted */
	freeable_storage?: number | null;
	fully_qualified_name?: string | null;
	/** Unique and permanent identifier for the package. */
	identifier_perm?: string | null;
	/** Return a map of identifier field names and their values. */
	identifiers?: { [key: string]: string | null } | null;
	indexed?: boolean | null;
	is_cancellable?: boolean | null;
	is_copyable?: boolean | null;
	is_deleteable?: boolean | null;
	is_downloadable?: boolean | null;
	is_hidden?: boolean | null;
	/** Whether the package has been detected as containing malware. Null when the package has not been scanned, or its format can't be. Requires Ultra plan. */
	is_malware_detected?: boolean | null;
	is_moveable?: boolean | null;
	is_quarantinable?: boolean | null;
	is_quarantined?: boolean | null;
	is_resyncable?: boolean | null;
	/** Deprecated. Whether the package can be scanned for vulnerabilities. */
	is_security_scannable?: boolean | null;
	is_sync_awaiting?: boolean | null;
	is_sync_completed?: boolean | null;
	is_sync_failed?: boolean | null;
	is_sync_in_flight?: boolean | null;
	is_sync_in_progress?: boolean | null;
	/** The license of this package. */
	license?: string | null;
	/** The name of this package. */
	name?: string | null;
	namespace?: string | null;
	namespace_url?: string | null;
	num_files?: number | null;
	origin_repository?: string | null;
	origin_repository_url?: string | null;
	/** Whether the package's SPDX license is OSI-approved. */
	osi_approved?: boolean | null;
	/** The type of package contents. */
	package_type?: number | null;
	/** Whether or not the package has violated any policy. */
	policy_violated?: boolean | null;
	/** The raw license string. */
	raw_license?: string | null;
	/** The release of the package version (if any). */
	release?: string | null;
	/** The release notes for this package (if any). */
	release_notes?: string | null;
	repository?: string | null;
	repository_url?: string | null;
	/** Deprecated. The datetime the security scanning was completed. */
	security_scan_completed_at?: string | null;
	/** Deprecated. The datetime the security scanning was started. */
	security_scan_started_at?: string | null;
	/** Deprecated. The status of security scanning for the package. */
	security_scan_status?: string | null;
	/** Deprecated. The datetime the security scanning status was updated. */
	security_scan_status_updated_at?: string | null;
	self_html_url?: string | null;
	self_url?: string | null;
	self_webapp_url?: string | null;
	signature_url?: string | null;
	/** The calculated size of the package. */
	size?: number | null;
	/** The public unique identifier for the package. */
	slug?: string | null;
	slug_perm?: string | null;
	/** The SPDX license identifier for this package. */
	spdx_license?: string | null;
	/** The synchronisation (in progress) stage of the package. */
	stage?: number | null;
	stage_str?: string | null;
	/** The datetime the package stage was updated at. */
	stage_updated_at?: string | null;
	/** The synchronisation status of the package. */
	status?: number | null;
	/** A textual description for the synchronous status reason (if any */
	status_reason?: string | null;
	status_str?: string | null;
	/** The datetime the package status was updated at. */
	status_updated_at?: string | null;
	status_url?: string | null;
	/** Absolute store path for the package, including store hash and name. */
	store_path?: string | null;
	subtype?: string | null;
	/** A one-liner synopsis of this package. */
	summary?: string | null;
	/** The datetime the package sync was finished at. */
	sync_finished_at?: string | null;
	/** Synchronisation progress (from 0-100) */
	sync_progress?: number | null;
	tags?: CloudsmithTags | null;
	tags_automatic?: CloudsmithTags | null;
	tags_immutable?: CloudsmithTags | null;
	/** All static tags on the package, grouped by context. Static tags are derived from the package's properties at request time and carry a 'context' (rather than a tag type). Includes format-specific badges and the package's architecture, subtype, and extension. */
	tags_static?: { [key: string]: Array<string> } | null;
	type_display?: string | null;
	/** The date this package was uploaded. */
	uploaded_at?: string | null;
	uploader?: string | null;
	uploader_url?: string | null;
	/** The raw version for this package. */
	version?: string | null;
	version_orig?: string | null;
	vulnerability_counts?: CloudsmithWebOSVSeverityCounts | null;
	/** Deprecated. The URL of the package's vulnerability scan results. */
	vulnerability_scan_results_url?: string | null;
};

export type CloudsmithPackageBulkActionResponse = {
	/** The action that was performed. */
	action?: string | null;
	/** List of package identifiers that were successfully actioned. */
	packages_actioned?: Array<string> | null;
	/** Dictionary of package identifiers that failed with their error details. */
	packages_failed_to_action?: {
		[key: string]: { [key: string]: string | null };
	} | null;
};

export type CloudsmithPackageCopy = {
	architectures?: Array<CloudsmithArchitecture> | null;
	cdn_url?: string | null;
	checksum_md5?: string | null;
	checksum_sha1?: string | null;
	checksum_sha256?: string | null;
	checksum_sha512?: string | null;
	/** A checksum of all of the package's dependencies. */
	dependencies_checksum_md5?: string | null;
	dependencies_url?: string | null;
	/** A textual description of this package. */
	description?: string | null;
	display_name?: string | null;
	/** Where the package originated, for example: 'upstream' (proxied/cached from a configured upstream), 'connected_repository' (blended in from a connected target repository), or 'manual_upload' (uploaded directly to Cloudsmith). */
	display_source?: string | null;
	distro?: CloudsmithDistribution | null;
	distro_version?: CloudsmithDistributionVersion | null;
	downloads?: number | null;
	/** The epoch of the package version (if any). */
	epoch?: number | null;
	extension?: string | null;
	filename?: string | null;
	/** Full path to the file, including filename e.g. bin/utils/tool.tar.gz */
	filepath?: string | null;
	files?: Array<CloudsmithPackageFile> | null;
	format?: string | null;
	format_url?: string | null;
	/** Amount of storage that will be freed if this package is deleted */
	freeable_storage?: number | null;
	fully_qualified_name?: string | null;
	/** Unique and permanent identifier for the package. */
	identifier_perm?: string | null;
	/** Return a map of identifier field names and their values. */
	identifiers?: { [key: string]: string | null } | null;
	indexed?: boolean | null;
	is_cancellable?: boolean | null;
	is_copyable?: boolean | null;
	is_deleteable?: boolean | null;
	is_downloadable?: boolean | null;
	is_hidden?: boolean | null;
	is_moveable?: boolean | null;
	is_quarantinable?: boolean | null;
	is_quarantined?: boolean | null;
	is_resyncable?: boolean | null;
	/** Deprecated. Whether the package can be scanned for vulnerabilities. */
	is_security_scannable?: boolean | null;
	is_sync_awaiting?: boolean | null;
	is_sync_completed?: boolean | null;
	is_sync_failed?: boolean | null;
	is_sync_in_flight?: boolean | null;
	is_sync_in_progress?: boolean | null;
	/** The license of this package. */
	license?: string | null;
	/** The name of this package. */
	name?: string | null;
	namespace?: string | null;
	namespace_url?: string | null;
	num_files?: number | null;
	origin_repository?: string | null;
	origin_repository_url?: string | null;
	/** Whether the package's SPDX license is OSI-approved. */
	osi_approved?: boolean | null;
	/** The type of package contents. */
	package_type?: number | null;
	/** Whether or not the package has violated any policy. */
	policy_violated?: boolean | null;
	/** The raw license string. */
	raw_license?: string | null;
	/** The release of the package version (if any). */
	release?: string | null;
	/** The release notes for this package (if any). */
	release_notes?: string | null;
	/** The repository the package will be copied to. */
	repository?: string | null;
	repository_url?: string | null;
	/** Deprecated. The datetime the security scanning was completed. */
	security_scan_completed_at?: string | null;
	/** Deprecated. The datetime the security scanning was started. */
	security_scan_started_at?: string | null;
	/** Deprecated. The status of security scanning for the package. */
	security_scan_status?: string | null;
	/** Deprecated. The datetime the security scanning status was updated. */
	security_scan_status_updated_at?: string | null;
	self_html_url?: string | null;
	self_url?: string | null;
	self_webapp_url?: string | null;
	signature_url?: string | null;
	/** The calculated size of the package. */
	size?: number | null;
	/** The public unique identifier for the package. */
	slug?: string | null;
	slug_perm?: string | null;
	/** The SPDX license identifier for this package. */
	spdx_license?: string | null;
	/** The synchronisation (in progress) stage of the package. */
	stage?: number | null;
	stage_str?: string | null;
	/** The datetime the package stage was updated at. */
	stage_updated_at?: string | null;
	/** The synchronisation status of the package. */
	status?: number | null;
	/** A textual description for the synchronous status reason (if any */
	status_reason?: string | null;
	status_str?: string | null;
	/** The datetime the package status was updated at. */
	status_updated_at?: string | null;
	status_url?: string | null;
	/** Absolute store path for the package, including store hash and name. */
	store_path?: string | null;
	subtype?: string | null;
	/** A one-liner synopsis of this package. */
	summary?: string | null;
	/** The datetime the package sync was finished at. */
	sync_finished_at?: string | null;
	/** Synchronisation progress (from 0-100) */
	sync_progress?: number | null;
	tags?: CloudsmithTags | null;
	tags_automatic?: CloudsmithTags | null;
	tags_immutable?: CloudsmithTags | null;
	/** All static tags on the package, grouped by context. Static tags are derived from the package's properties at request time and carry a 'context' (rather than a tag type). Includes format-specific badges and the package's architecture, subtype, and extension. */
	tags_static?: { [key: string]: Array<string> } | null;
	type_display?: string | null;
	/** The date this package was uploaded. */
	uploaded_at?: string | null;
	uploader?: string | null;
	uploader_url?: string | null;
	/** The raw version for this package. */
	version?: string | null;
	version_orig?: string | null;
	/** Deprecated. The URL of the package's vulnerability scan results. */
	vulnerability_scan_results_url?: string | null;
};

export type CloudsmithPackageDenyPolicy = {
	action?: string | null;
	created_at?: string | null;
	description?: string | null;
	/** Whether this rule is enabled or disabled. */
	enabled?: boolean | null;
	name?: string | null;
	/** Packages that match this query will trigger this deny rule. */
	package_query_string?: string | null;
	slug_perm?: string | null;
	status?: string | null;
	updated_at?: string | null;
};

export type CloudsmithPackageDependencies = {
	dependencies?: Array<CloudsmithPackageDependency> | null;
};

export type CloudsmithPackageDependency = {
	dep_type?: string | null;
	name?: string | null;
	operator?: string | null;
	version?: string | null;
};

export type CloudsmithPackageDetail = {
	architectures?: Array<CloudsmithArchitecture> | null;
	cdn_url?: string | null;
	checksum_md5?: string | null;
	checksum_sha1?: string | null;
	checksum_sha256?: string | null;
	checksum_sha512?: string | null;
	/** A checksum of all of the package's dependencies. */
	dependencies_checksum_md5?: string | null;
	dependencies_url?: string | null;
	/** A textual description of this package. */
	description?: string | null;
	display_name?: string | null;
	/** Where the package originated, for example: 'upstream' (proxied/cached from a configured upstream), 'connected_repository' (blended in from a connected target repository), or 'manual_upload' (uploaded directly to Cloudsmith). */
	display_source?: string | null;
	distro?: CloudsmithDistribution | null;
	distro_version?: CloudsmithDistributionVersion | null;
	downloads?: number | null;
	/** The epoch of the package version (if any). */
	epoch?: number | null;
	extension?: string | null;
	filename?: string | null;
	/** Full path to the file, including filename e.g. bin/utils/tool.tar.gz */
	filepath?: string | null;
	files?: Array<CloudsmithPackageFile> | null;
	format?: string | null;
	format_url?: string | null;
	/** Amount of storage that will be freed if this package is deleted */
	freeable_storage?: number | null;
	fully_qualified_name?: string | null;
	/** Whether the package has any dependencies (top-level or from its SBOM). */
	has_dependencies?: boolean | null;
	/** Unique and permanent identifier for the package. */
	identifier_perm?: string | null;
	/** Return a map of identifier field names and their values. */
	identifiers?: { [key: string]: string | null } | null;
	indexed?: boolean | null;
	is_cancellable?: boolean | null;
	is_copyable?: boolean | null;
	is_deleteable?: boolean | null;
	is_downloadable?: boolean | null;
	is_hidden?: boolean | null;
	/** Whether the package has been detected as containing malware. Null when the package has not been scanned, or its format can't be. Requires Ultra plan. */
	is_malware_detected?: boolean | null;
	is_moveable?: boolean | null;
	is_quarantinable?: boolean | null;
	is_quarantined?: boolean | null;
	is_resyncable?: boolean | null;
	/** Deprecated. Whether the package can be scanned for vulnerabilities. */
	is_security_scannable?: boolean | null;
	is_sync_awaiting?: boolean | null;
	is_sync_completed?: boolean | null;
	is_sync_failed?: boolean | null;
	is_sync_in_flight?: boolean | null;
	is_sync_in_progress?: boolean | null;
	/** The license of this package. */
	license?: string | null;
	/** The name of this package. */
	name?: string | null;
	namespace?: string | null;
	namespace_url?: string | null;
	num_files?: number | null;
	origin_repository?: string | null;
	origin_repository_url?: string | null;
	/** Whether the package's SPDX license is OSI-approved. */
	osi_approved?: boolean | null;
	/** The type of package contents. */
	package_type?: number | null;
	/** The skills a plugin bundles. Null for any other package. */
	plugin_skills?: Array<CloudsmithPluginSkill> | null;
	/** Whether or not the package has violated any policy. */
	policy_violated?: boolean | null;
	/** The raw license string. */
	raw_license?: string | null;
	/** The release of the package version (if any). */
	release?: string | null;
	/** The release notes for this package (if any). */
	release_notes?: string | null;
	repository?: string | null;
	repository_url?: string | null;
	/** Deprecated. The datetime the security scanning was completed. */
	security_scan_completed_at?: string | null;
	/** Deprecated. The datetime the security scanning was started. */
	security_scan_started_at?: string | null;
	/** Deprecated. The status of security scanning for the package. */
	security_scan_status?: string | null;
	/** Deprecated. The datetime the security scanning status was updated. */
	security_scan_status_updated_at?: string | null;
	self_html_url?: string | null;
	self_url?: string | null;
	self_webapp_url?: string | null;
	signature_url?: string | null;
	/** The calculated size of the package. */
	size?: number | null;
	/** The public unique identifier for the package. */
	slug?: string | null;
	slug_perm?: string | null;
	/** The SPDX license identifier for this package. */
	spdx_license?: string | null;
	/** The synchronisation (in progress) stage of the package. */
	stage?: number | null;
	stage_str?: string | null;
	/** The datetime the package stage was updated at. */
	stage_updated_at?: string | null;
	/** The synchronisation status of the package. */
	status?: number | null;
	/** A textual description for the synchronous status reason (if any */
	status_reason?: string | null;
	status_str?: string | null;
	/** The datetime the package status was updated at. */
	status_updated_at?: string | null;
	status_url?: string | null;
	/** Absolute store path for the package, including store hash and name. */
	store_path?: string | null;
	subtype?: string | null;
	/** A one-liner synopsis of this package. */
	summary?: string | null;
	/** The datetime the package sync was finished at. */
	sync_finished_at?: string | null;
	/** Synchronisation progress (from 0-100) */
	sync_progress?: number | null;
	tags?: CloudsmithTags | null;
	tags_automatic?: CloudsmithTags | null;
	tags_immutable?: CloudsmithTags | null;
	/** All static tags on the package, grouped by context. Static tags are derived from the package's properties at request time and carry a 'context' (rather than a tag type). Includes format-specific badges and the package's architecture, subtype, and extension. */
	tags_static?: { [key: string]: Array<string> } | null;
	type_display?: string | null;
	/** The date this package was uploaded. */
	uploaded_at?: string | null;
	uploader?: string | null;
	uploader_url?: string | null;
	/** The raw version for this package. */
	version?: string | null;
	version_orig?: string | null;
	vulnerability_counts?: CloudsmithWebOSVSeverityCounts | null;
	/** Deprecated. The URL of the package's vulnerability scan results. */
	vulnerability_scan_results_url?: string | null;
};

export type CloudsmithPackageFile = {
	cdn_url?: string | null;
	checksum_md5?: string | null;
	checksum_sha1?: string | null;
	checksum_sha256?: string | null;
	checksum_sha512?: string | null;
	downloads?: number | null;
	filename?: string | null;
	is_downloadable?: boolean | null;
	is_primary?: boolean | null;
	is_synchronised?: boolean | null;
	signature_url?: string | null;
	/** The calculated size of the file. */
	size?: number | null;
	slug_perm?: string | null;
	/** Freeform descriptor that describes what the file is. */
	tag?: string | null;
};

export type CloudsmithPackageFilePartsUpload = {
	/** The identifier for the file to use uploading parts. */
	identifier?: string | null;
	/** The querystring to use for the next-step PUT upload. */
	upload_querystring?: string | null;
	/** The URL to use for the next-step PUT upload */
	upload_url?: string | null;
};

export type CloudsmithPackageFileUpload = {
	/** The identifier for the file to use when creating packages */
	identifier?: string | null;
	/** The dictionary of fields that must be sent with POST uploads */
	upload_fields?: Record<string, CloudsmithJsonValue> | null;
	/** The dictionary of headers that must be sent with uploads */
	upload_headers?: Record<string, CloudsmithJsonValue> | null;
	/** The querystring to use for the next-step POST or PUT upload */
	upload_querystring?: string | null;
	/** The URL to use for the next-step POST or PUT upload */
	upload_url?: string | null;
};

export type CloudsmithPackageGroup = {
	backend_kind?: number | null;
	count?: number | null;
	last_push?: string | null;
	name?: string | null;
	num_downloads?: number | null;
	size?: number | null;
};

export type CloudsmithPackageLicensePolicyEvaluationRequest = {
	created_at?: string | null;
	evaluation_count?: number | null;
	policy?: CloudsmithNestedLicensePolicy | null;
	slug_perm?: string | null;
	status?: string | null;
	updated_at?: string | null;
	violation_count?: number | null;
};

export type CloudsmithPackageLicensePolicyViolationLog = {
	event_at?: string | null;
	package?: CloudsmithPackageVulnerability | null;
	policy?: CloudsmithNestedLicensePolicy | null;
	reasons?: Array<string> | null;
};

/** Details of the actor that performed the package log event. */
export type CloudsmithPackageLogEventActor = {
	/** User unique identifier. */
	slug_perm?: string | null;
	/** User slug. */
	slug?: string | null;
	/** User email. */
	email?: string | null;
	/** Kind of actor that performed the event. * `USER` - User * `SERVICE` - Service */
	user_type?: CloudsmithUserTypeEnum | null;
};

/** Details of a package in a package log event. */
export type CloudsmithPackageLogPackage = {
	/** Unique identifier of the package. */
	slug_perm?: string | null;
	/** Name of the package. */
	name?: string | null;
	/** Version of the package. */
	version?: string | null;
	/** Format of the package. * `DEB` - Debian * `RPM` - RedHat * `RUBY` - Ruby * `PYTHON` - Python * `MAVEN` - Maven * `BOWER` - Bower * `DOCKER` - Docker * `RAW` - Raw * `CHOCOLATEY` - Chocolatey * `NPM` - npm * `NUGET` - NuGet * `VAGRANT` - Vagrant * `COMPOSER` - Composer * `ALPINE` - Alpine *… */
	format?: CloudsmithFormatEnum | null;
	/** Size of the package in bytes. */
	size?: number | null;
};

/** Details of a repository in a package log event. */
export type CloudsmithPackageLogRepository = {
	/** Unique identifier of the repository containing the package. */
	slug_perm?: string | null;
	/** Slug of the repository containing the package. */
	slug?: string | null;
	/** Name of the repository containing the package. */
	name?: string | null;
};

/** A package log event. */
export type CloudsmithPackageLogsResponse = {
	/** Timestamp when the event occurred. */
	event_at?: string | null;
	/** Action performed on the package. * `SYNC` - sync * `DELETE` - delete * `COPY` - copy * `MOVE` - move * `RESYNC` - resync * `REPUBLISH` - republish * `UNPUBLISH` - unpublish * `TAGS_CHANGED` - tags changed * `QUARANTINE` - quarantined * `RESTORE` - restored * `POLICY_VIOLATION` - policy violation… */
	event_action?: CloudsmithEventActionEnum | null;
	/** Details of the package involved in the log event. */
	package?: CloudsmithPackageLogPackage | null;
	/** Details of the repository containing the package. */
	repository?: CloudsmithPackageLogRepository | null;
	/** Details of the actor that performed the event. */
	event_actor?: CloudsmithPackageLogEventActor | null;
	/** Location where the event occurred. */
	event_location?: string | null;
	/** Whether the package was deleted by a retention rule. */
	was_deleted_by_retention_rule?: boolean | null;
	/** Additional human-readable context for the event, such as tag change details. May be empty, or formatted like "Updated from 'X' to 'Y'", "Changed to 'Y'", or "Cleared from 'X'". */
	event_context?: string | null;
};

export type CloudsmithPackageMove = {
	architectures?: Array<CloudsmithArchitecture> | null;
	cdn_url?: string | null;
	checksum_md5?: string | null;
	checksum_sha1?: string | null;
	checksum_sha256?: string | null;
	checksum_sha512?: string | null;
	/** A checksum of all of the package's dependencies. */
	dependencies_checksum_md5?: string | null;
	dependencies_url?: string | null;
	/** A textual description of this package. */
	description?: string | null;
	display_name?: string | null;
	/** Where the package originated, for example: 'upstream' (proxied/cached from a configured upstream), 'connected_repository' (blended in from a connected target repository), or 'manual_upload' (uploaded directly to Cloudsmith). */
	display_source?: string | null;
	distro?: CloudsmithDistribution | null;
	distro_version?: CloudsmithDistributionVersion | null;
	downloads?: number | null;
	/** The epoch of the package version (if any). */
	epoch?: number | null;
	extension?: string | null;
	filename?: string | null;
	/** Full path to the file, including filename e.g. bin/utils/tool.tar.gz */
	filepath?: string | null;
	files?: Array<CloudsmithPackageFile> | null;
	format?: string | null;
	format_url?: string | null;
	/** Amount of storage that will be freed if this package is deleted */
	freeable_storage?: number | null;
	fully_qualified_name?: string | null;
	/** Unique and permanent identifier for the package. */
	identifier_perm?: string | null;
	/** Return a map of identifier field names and their values. */
	identifiers?: { [key: string]: string | null } | null;
	indexed?: boolean | null;
	is_cancellable?: boolean | null;
	is_copyable?: boolean | null;
	is_deleteable?: boolean | null;
	is_downloadable?: boolean | null;
	is_hidden?: boolean | null;
	is_moveable?: boolean | null;
	is_quarantinable?: boolean | null;
	is_quarantined?: boolean | null;
	is_resyncable?: boolean | null;
	/** Deprecated. Whether the package can be scanned for vulnerabilities. */
	is_security_scannable?: boolean | null;
	is_sync_awaiting?: boolean | null;
	is_sync_completed?: boolean | null;
	is_sync_failed?: boolean | null;
	is_sync_in_flight?: boolean | null;
	is_sync_in_progress?: boolean | null;
	/** The license of this package. */
	license?: string | null;
	/** The name of this package. */
	name?: string | null;
	namespace?: string | null;
	namespace_url?: string | null;
	num_files?: number | null;
	origin_repository?: string | null;
	origin_repository_url?: string | null;
	/** Whether the package's SPDX license is OSI-approved. */
	osi_approved?: boolean | null;
	/** The type of package contents. */
	package_type?: number | null;
	/** Whether or not the package has violated any policy. */
	policy_violated?: boolean | null;
	/** The raw license string. */
	raw_license?: string | null;
	/** The release of the package version (if any). */
	release?: string | null;
	/** The release notes for this package (if any). */
	release_notes?: string | null;
	/** The repository the package will be moved to. */
	repository?: string | null;
	repository_url?: string | null;
	/** Deprecated. The datetime the security scanning was completed. */
	security_scan_completed_at?: string | null;
	/** Deprecated. The datetime the security scanning was started. */
	security_scan_started_at?: string | null;
	/** Deprecated. The status of security scanning for the package. */
	security_scan_status?: string | null;
	/** Deprecated. The datetime the security scanning status was updated. */
	security_scan_status_updated_at?: string | null;
	self_html_url?: string | null;
	self_url?: string | null;
	self_webapp_url?: string | null;
	signature_url?: string | null;
	/** The calculated size of the package. */
	size?: number | null;
	/** The public unique identifier for the package. */
	slug?: string | null;
	slug_perm?: string | null;
	/** The SPDX license identifier for this package. */
	spdx_license?: string | null;
	/** The synchronisation (in progress) stage of the package. */
	stage?: number | null;
	stage_str?: string | null;
	/** The datetime the package stage was updated at. */
	stage_updated_at?: string | null;
	/** The synchronisation status of the package. */
	status?: number | null;
	/** A textual description for the synchronous status reason (if any */
	status_reason?: string | null;
	status_str?: string | null;
	/** The datetime the package status was updated at. */
	status_updated_at?: string | null;
	status_url?: string | null;
	/** Absolute store path for the package, including store hash and name. */
	store_path?: string | null;
	subtype?: string | null;
	/** A one-liner synopsis of this package. */
	summary?: string | null;
	/** The datetime the package sync was finished at. */
	sync_finished_at?: string | null;
	/** Synchronisation progress (from 0-100) */
	sync_progress?: number | null;
	tags?: CloudsmithTags | null;
	tags_automatic?: CloudsmithTags | null;
	tags_immutable?: CloudsmithTags | null;
	/** All static tags on the package, grouped by context. Static tags are derived from the package's properties at request time and carry a 'context' (rather than a tag type). Includes format-specific badges and the package's architecture, subtype, and extension. */
	tags_static?: { [key: string]: Array<string> } | null;
	type_display?: string | null;
	/** The date this package was uploaded. */
	uploaded_at?: string | null;
	uploader?: string | null;
	uploader_url?: string | null;
	/** The raw version for this package. */
	version?: string | null;
	version_orig?: string | null;
	/** Deprecated. The URL of the package's vulnerability scan results. */
	vulnerability_scan_results_url?: string | null;
};

export type CloudsmithPackageQuarantine = {
	architectures?: Array<CloudsmithArchitecture> | null;
	cdn_url?: string | null;
	checksum_md5?: string | null;
	checksum_sha1?: string | null;
	checksum_sha256?: string | null;
	checksum_sha512?: string | null;
	/** A checksum of all of the package's dependencies. */
	dependencies_checksum_md5?: string | null;
	dependencies_url?: string | null;
	/** A textual description of this package. */
	description?: string | null;
	display_name?: string | null;
	/** Where the package originated, for example: 'upstream' (proxied/cached from a configured upstream), 'connected_repository' (blended in from a connected target repository), or 'manual_upload' (uploaded directly to Cloudsmith). */
	display_source?: string | null;
	distro?: CloudsmithDistribution | null;
	distro_version?: CloudsmithDistributionVersion | null;
	downloads?: number | null;
	/** The epoch of the package version (if any). */
	epoch?: number | null;
	extension?: string | null;
	filename?: string | null;
	/** Full path to the file, including filename e.g. bin/utils/tool.tar.gz */
	filepath?: string | null;
	files?: Array<CloudsmithPackageFile> | null;
	format?: string | null;
	format_url?: string | null;
	/** Amount of storage that will be freed if this package is deleted */
	freeable_storage?: number | null;
	fully_qualified_name?: string | null;
	/** Unique and permanent identifier for the package. */
	identifier_perm?: string | null;
	/** Return a map of identifier field names and their values. */
	identifiers?: { [key: string]: string | null } | null;
	indexed?: boolean | null;
	is_cancellable?: boolean | null;
	is_copyable?: boolean | null;
	is_deleteable?: boolean | null;
	is_downloadable?: boolean | null;
	is_hidden?: boolean | null;
	is_moveable?: boolean | null;
	is_quarantinable?: boolean | null;
	is_quarantined?: boolean | null;
	is_resyncable?: boolean | null;
	/** Deprecated. Whether the package can be scanned for vulnerabilities. */
	is_security_scannable?: boolean | null;
	is_sync_awaiting?: boolean | null;
	is_sync_completed?: boolean | null;
	is_sync_failed?: boolean | null;
	is_sync_in_flight?: boolean | null;
	is_sync_in_progress?: boolean | null;
	/** The license of this package. */
	license?: string | null;
	/** The name of this package. */
	name?: string | null;
	namespace?: string | null;
	namespace_url?: string | null;
	num_files?: number | null;
	origin_repository?: string | null;
	origin_repository_url?: string | null;
	/** Whether the package's SPDX license is OSI-approved. */
	osi_approved?: boolean | null;
	/** The type of package contents. */
	package_type?: number | null;
	/** Whether or not the package has violated any policy. */
	policy_violated?: boolean | null;
	/** The raw license string. */
	raw_license?: string | null;
	/** The release notes for this package (if any). */
	release_notes?: string | null;
	repository?: string | null;
	repository_url?: string | null;
	/** Deprecated. The datetime the security scanning was completed. */
	security_scan_completed_at?: string | null;
	/** Deprecated. The datetime the security scanning was started. */
	security_scan_started_at?: string | null;
	/** Deprecated. The status of security scanning for the package. */
	security_scan_status?: string | null;
	/** Deprecated. The datetime the security scanning status was updated. */
	security_scan_status_updated_at?: string | null;
	self_html_url?: string | null;
	self_url?: string | null;
	self_webapp_url?: string | null;
	signature_url?: string | null;
	/** The calculated size of the package. */
	size?: number | null;
	/** The public unique identifier for the package. */
	slug?: string | null;
	slug_perm?: string | null;
	/** The SPDX license identifier for this package. */
	spdx_license?: string | null;
	/** The synchronisation (in progress) stage of the package. */
	stage?: number | null;
	stage_str?: string | null;
	/** The datetime the package stage was updated at. */
	stage_updated_at?: string | null;
	/** The synchronisation status of the package. */
	status?: number | null;
	/** A textual description for the synchronous status reason (if any */
	status_reason?: string | null;
	status_str?: string | null;
	/** The datetime the package status was updated at. */
	status_updated_at?: string | null;
	status_url?: string | null;
	/** Absolute store path for the package, including store hash and name. */
	store_path?: string | null;
	subtype?: string | null;
	/** A one-liner synopsis of this package. */
	summary?: string | null;
	/** The datetime the package sync was finished at. */
	sync_finished_at?: string | null;
	/** Synchronisation progress (from 0-100) */
	sync_progress?: number | null;
	tags?: CloudsmithTags | null;
	tags_automatic?: CloudsmithTags | null;
	tags_immutable?: CloudsmithTags | null;
	/** All static tags on the package, grouped by context. Static tags are derived from the package's properties at request time and carry a 'context' (rather than a tag type). Includes format-specific badges and the package's architecture, subtype, and extension. */
	tags_static?: { [key: string]: Array<string> } | null;
	type_display?: string | null;
	/** The date this package was uploaded. */
	uploaded_at?: string | null;
	uploader?: string | null;
	uploader_url?: string | null;
	/** The raw version for this package. */
	version?: string | null;
	version_orig?: string | null;
	/** Deprecated. The URL of the package's vulnerability scan results. */
	vulnerability_scan_results_url?: string | null;
};

export type CloudsmithPackageResync = {
	architectures?: Array<CloudsmithArchitecture> | null;
	cdn_url?: string | null;
	checksum_md5?: string | null;
	checksum_sha1?: string | null;
	checksum_sha256?: string | null;
	checksum_sha512?: string | null;
	/** A checksum of all of the package's dependencies. */
	dependencies_checksum_md5?: string | null;
	dependencies_url?: string | null;
	/** A textual description of this package. */
	description?: string | null;
	display_name?: string | null;
	/** Where the package originated, for example: 'upstream' (proxied/cached from a configured upstream), 'connected_repository' (blended in from a connected target repository), or 'manual_upload' (uploaded directly to Cloudsmith). */
	display_source?: string | null;
	distro?: CloudsmithDistribution | null;
	distro_version?: CloudsmithDistributionVersion | null;
	downloads?: number | null;
	/** The epoch of the package version (if any). */
	epoch?: number | null;
	extension?: string | null;
	filename?: string | null;
	/** Full path to the file, including filename e.g. bin/utils/tool.tar.gz */
	filepath?: string | null;
	files?: Array<CloudsmithPackageFile> | null;
	format?: string | null;
	format_url?: string | null;
	/** Amount of storage that will be freed if this package is deleted */
	freeable_storage?: number | null;
	fully_qualified_name?: string | null;
	/** Unique and permanent identifier for the package. */
	identifier_perm?: string | null;
	/** Return a map of identifier field names and their values. */
	identifiers?: { [key: string]: string | null } | null;
	indexed?: boolean | null;
	is_cancellable?: boolean | null;
	is_copyable?: boolean | null;
	is_deleteable?: boolean | null;
	is_downloadable?: boolean | null;
	is_hidden?: boolean | null;
	is_moveable?: boolean | null;
	is_quarantinable?: boolean | null;
	is_quarantined?: boolean | null;
	is_resyncable?: boolean | null;
	/** Deprecated. Whether the package can be scanned for vulnerabilities. */
	is_security_scannable?: boolean | null;
	is_sync_awaiting?: boolean | null;
	is_sync_completed?: boolean | null;
	is_sync_failed?: boolean | null;
	is_sync_in_flight?: boolean | null;
	is_sync_in_progress?: boolean | null;
	/** The license of this package. */
	license?: string | null;
	/** The name of this package. */
	name?: string | null;
	namespace?: string | null;
	namespace_url?: string | null;
	num_files?: number | null;
	origin_repository?: string | null;
	origin_repository_url?: string | null;
	/** Whether the package's SPDX license is OSI-approved. */
	osi_approved?: boolean | null;
	/** The type of package contents. */
	package_type?: number | null;
	/** Whether or not the package has violated any policy. */
	policy_violated?: boolean | null;
	/** The raw license string. */
	raw_license?: string | null;
	/** The release of the package version (if any). */
	release?: string | null;
	/** The release notes for this package (if any). */
	release_notes?: string | null;
	repository?: string | null;
	repository_url?: string | null;
	/** Deprecated. The datetime the security scanning was completed. */
	security_scan_completed_at?: string | null;
	/** Deprecated. The datetime the security scanning was started. */
	security_scan_started_at?: string | null;
	/** Deprecated. The status of security scanning for the package. */
	security_scan_status?: string | null;
	/** Deprecated. The datetime the security scanning status was updated. */
	security_scan_status_updated_at?: string | null;
	self_html_url?: string | null;
	self_url?: string | null;
	self_webapp_url?: string | null;
	signature_url?: string | null;
	/** The calculated size of the package. */
	size?: number | null;
	/** The public unique identifier for the package. */
	slug?: string | null;
	slug_perm?: string | null;
	/** The SPDX license identifier for this package. */
	spdx_license?: string | null;
	/** The synchronisation (in progress) stage of the package. */
	stage?: number | null;
	stage_str?: string | null;
	/** The datetime the package stage was updated at. */
	stage_updated_at?: string | null;
	/** The synchronisation status of the package. */
	status?: number | null;
	/** A textual description for the synchronous status reason (if any */
	status_reason?: string | null;
	status_str?: string | null;
	/** The datetime the package status was updated at. */
	status_updated_at?: string | null;
	status_url?: string | null;
	/** Absolute store path for the package, including store hash and name. */
	store_path?: string | null;
	subtype?: string | null;
	/** A one-liner synopsis of this package. */
	summary?: string | null;
	/** The datetime the package sync was finished at. */
	sync_finished_at?: string | null;
	/** Synchronisation progress (from 0-100) */
	sync_progress?: number | null;
	tags?: CloudsmithTags | null;
	tags_automatic?: CloudsmithTags | null;
	tags_immutable?: CloudsmithTags | null;
	/** All static tags on the package, grouped by context. Static tags are derived from the package's properties at request time and carry a 'context' (rather than a tag type). Includes format-specific badges and the package's architecture, subtype, and extension. */
	tags_static?: { [key: string]: Array<string> } | null;
	type_display?: string | null;
	/** The date this package was uploaded. */
	uploaded_at?: string | null;
	uploader?: string | null;
	uploader_url?: string | null;
	/** The raw version for this package. */
	version?: string | null;
	version_orig?: string | null;
	/** Deprecated. The URL of the package's vulnerability scan results. */
	vulnerability_scan_results_url?: string | null;
};

/** * `AVAILABLE` - The package is available for download. * `DELETED` - The package is deleted. * `QUARANTINED` - The package is quarantined. * `HIDDEN` - The package is hidden. */
export type CloudsmithPackageStateEnum = string;

export type CloudsmithPackageStatus = {
	is_cancellable?: boolean | null;
	is_copyable?: boolean | null;
	is_deleteable?: boolean | null;
	is_downloadable?: boolean | null;
	is_hidden?: boolean | null;
	is_moveable?: boolean | null;
	is_quarantinable?: boolean | null;
	is_quarantined?: boolean | null;
	is_resyncable?: boolean | null;
	/** Deprecated. Whether the package can be scanned for vulnerabilities. */
	is_security_scannable?: boolean | null;
	is_sync_awaiting?: boolean | null;
	is_sync_completed?: boolean | null;
	is_sync_failed?: boolean | null;
	is_sync_in_flight?: boolean | null;
	is_sync_in_progress?: boolean | null;
	self_url?: string | null;
	/** The synchronisation (in progress) stage of the package. */
	stage?: number | null;
	stage_str?: string | null;
	/** The datetime the package stage was updated at. */
	stage_updated_at?: string | null;
	/** The synchronisation status of the package. */
	status?: number | null;
	/** A textual description for the synchronous status reason (if any */
	status_reason?: string | null;
	status_str?: string | null;
	/** The datetime the package status was updated at. */
	status_updated_at?: string | null;
	/** The datetime the package sync was finished at. */
	sync_finished_at?: string | null;
	/** Synchronisation progress (from 0-100) */
	sync_progress?: number | null;
};

/** * `AUTOMATIC` - Automatic * `MANUAL` - Manual */
export type CloudsmithPackageTagSourceTypeEnum = string;

/** * `INFO` - Info * `SOME_VERSION` - Some Version * `LATEST_VERSION` - Latest Version * `ANNOTATION` - Annotation */
export type CloudsmithPackageTagTypeEnum = string;

/** * `BINARY` - Binary * `SOURCE` - Source * `COMBINED` - Combined * `OTHER` - Other */
export type CloudsmithPackageTypeEnum = string;

export type CloudsmithPackageUsageMetrics = {
	packages?: CloudsmithCommonMetrics | null;
};

export type CloudsmithPackageVersionBadge = Record<string, CloudsmithJsonValue>;

export type CloudsmithPackageVulnerability = {
	identifier?: string | null;
	/** The name of this package. */
	name?: string | null;
	url?: string | null;
	/** The raw version for this package. */
	version?: string | null;
};

export type CloudsmithPackageVulnerabilityPolicyEvaluationRequest = {
	created_at?: string | null;
	evaluation_count?: number | null;
	policy?: CloudsmithNestedVulnerabilityPolicy | null;
	slug_perm?: string | null;
	status?: string | null;
	updated_at?: string | null;
	violation_count?: number | null;
};

export type CloudsmithPackageVulnerabilityPolicyViolationLog = {
	event_at?: string | null;
	package?: CloudsmithPackageVulnerability | null;
	policy?: CloudsmithNestedVulnerabilityPolicy | null;
	reasons?: Array<string> | null;
	vulnerability_scan_results?: CloudsmithNestedVulnerabilityScanResults | null;
};

export type CloudsmithPaginatedArtifactMetadataReadList = {
	results?: Array<CloudsmithArtifactMetadataRead> | null;
};

export type CloudsmithPaginatedDomainList = {
	results?: Array<CloudsmithDomain> | null;
};

export type CloudsmithPaginatedPackageLogsResponseList = {
	results?: Array<CloudsmithPackageLogsResponse> | null;
};

export type CloudsmithPaginatedPolicyActionList = {
	results?: Array<CloudsmithPolicyAction> | null;
};

export type CloudsmithPaginatedPolicyDecisionLogList = {
	results?: Array<CloudsmithPolicyDecisionLog> | null;
};

export type CloudsmithPaginatedPolicyDecisionLogV1SummaryList = {
	results?: Array<CloudsmithPolicyDecisionLogV1Summary> | null;
};

export type CloudsmithPaginatedPolicyList = {
	results?: Array<CloudsmithPolicy> | null;
};

export type CloudsmithPaginatedWebOSVVulnerabilityList = {
	results?: Array<CloudsmithWebOSVVulnerability> | null;
};

export type CloudsmithPaginatedWebPackageVulnerabilitySummaryList = {
	results?: Array<CloudsmithWebPackageVulnerabilitySummary> | null;
};

export type CloudsmithPluginSkill = {
	/** The skill's description, if it declares one. Truncated to 200 characters. */
	description?: string | null;
	name?: string | null;
};

export type CloudsmithPolicy = {
	/** The date and time the policy was created. */
	created_at?: string | null;
	/** The description of the Policy. */
	description?: string | null;
	/** The name of the Policy. */
	name?: string | null;
	/** The rego code which constitutes the Policy logic. */
	rego?: string | null;
	/** If true, the policy is enabled. */
	enabled?: boolean | null;
	/** If true and the policy matches, no further policies are evaluated. */
	is_terminal?: boolean | null;
	/** Whether this policy is read-only (only specific variables can be updated). */
	read_only?: boolean | null;
	/** The Policy identifier. */
	slug_perm?: string | null;
	/** The date and time the policy was updated. */
	updated_at?: string | null;
	/** The version of the rego code. */
	version?: number | null;
	/** The order in which this policy is evaluated relative to other policies. */
	precedence?: number | null;
};

export type CloudsmithPolicyAction =
	| CloudsmithBlockPackagePolicyActionTyped
	| CloudsmithSetPackageStatePolicyActionTyped
	| CloudsmithAddPackageTagsPolicyActionTyped
	| CloudsmithRemovePackageTagsPolicyActionTyped;

/** An Advisory is all the known information about a vulnerability. */
export type CloudsmithPolicyAdvisory = {
	/** The CVSS score details. */
	cvss?: { [key: string]: CloudsmithPolicyAdvisoryCvss } | null;
	/** The EPSS details. Null if not available. */
	epss?: CloudsmithPolicyAdvisoryEpss | null;
	/** The format of the vulnerable package. */
	format?: string | null;
	/** The vulnerability identifier. E.g. CVE-2021-1234. */
	identifier?: string | null;
	/** The name of the vulnerable package. */
	package_name?: string | null;
	/** List of patched versions, if available. */
	patched_versions?: Array<string> | null;
	/** The published date of vulnerability. */
	published_date?: string | null;
	/** The severity level of the vulnerability. * `LOW` - LOW * `MEDIUM` - MEDIUM * `HIGH` - HIGH * `CRITICAL` - CRITICAL */
	severity?: CloudsmithSeverityEnum | null;
	/** The advisory source details. */
	source?: CloudsmithPolicyAdvisorySource | null;
	/** The title of the advisory. */
	title?: string | null;
	/** List of known vulnerable versions. */
	vulnerable_versions?: Array<string> | null;
};

/** A CVSS score and vector string. */
export type CloudsmithPolicyAdvisoryCvss = {
	/** The CVSS V2 score. */
	V2Score?: number | null;
	/** The CVSS V2 vector string. */
	V2Vector?: string | null;
	/** The CVSS V3 score. */
	V3Score?: number | null;
	/** The CVSS V3 vector string. */
	V3Vector?: string | null;
};

/** The EPSS score and percentile. */
export type CloudsmithPolicyAdvisoryEpss = {
	/** The EPSS score. Null if not available. */
	score?: number | null;
	/** The EPSS percentile. Null if not available. */
	percentile?: number | null;
};

/** The source of the advisory. */
export type CloudsmithPolicyAdvisorySource = {
	/** The advisory source name. */
	name?: string | null;
	/** The advisory source URL. */
	url?: string | null;
};

/** The package architecture for policy purposes. */
export type CloudsmithPolicyArchitecture = {
	description?: string | null;
	name?: string | null;
};

/** Minimal read-only serializer for generic metadata entries in policy input. */
export type CloudsmithPolicyArtifactMetadata = {
	content?: CloudsmithJsonValue | null;
	source_kind?: CloudsmithSourceKindEnum | null;
	source_identity?: string | null;
};

/** Serializer for policy decision logs */
export type CloudsmithPolicyDecisionLog = {
	id?: string | null;
	correlation_id?: string | null;
	policy?: CloudsmithPolicy | null;
	started_at?: string | null;
	ended_at?: string | null;
	policy_input?: CloudsmithPolicyInput | null;
	policy_output?: CloudsmithJsonValue | null;
	/** The actions configured against the policy. */
	actions?: Array<CloudsmithPolicyAction> | null;
	/** The actions which were invoked on this package. */
	parsed_actions?: CloudsmithJsonValue | null;
};

/** A summary of a policy decision log. */
export type CloudsmithPolicyDecisionLogV1Summary = {
	/** A ULID which uniquely identifies this decision log in the context of the correlation_id. */
	id?: string | null;
	actions?: Record<string, CloudsmithJsonValue> | null;
	/** A UUID which identifies the group of decision logs which were generated off the back of a single evaluation trigger. */
	correlation_id?: string | null;
	ended_at?: string | null;
	/** Whether the policy evaluation matched the package. */
	match?: boolean | null;
	/** The format of the package which policy evaluation occurred for. */
	package_format?: string | null;
	/** The name of the package which policy evaluation occurred for. */
	package_name?: string | null;
	/** The slug of the package which policy evaluation occurred for. */
	package_slug?: string | null;
	/** The identifier of the package which policy evaluation occurred for. */
	package_slug_perm?: string | null;
	/** The version of the package which policy evaluation occurred for. */
	package_version?: string | null;
	/** Whether the evaluated policy was terminal. */
	policy_is_terminal?: boolean | null;
	/** The name of the policy. */
	policy_name?: string | null;
	/** The order in which the policy was evaluated relative to other policies in the same correlation_id group. */
	policy_precedence?: number | null;
	/** The identifier of the policy. */
	policy_slug_perm?: string | null;
	/** The version of the policy. */
	policy_version?: number | null;
	/** The name of the repository which the package belongs to. */
	repository_name?: string | null;
	/** The slug of the repository which the package belongs to. */
	repository_slug?: string | null;
	/** The identifier of the repository which the package belongs to. */
	repository_slug_perm?: string | null;
	/** The date and time at which policy evaluation started. */
	started_at?: string | null;
};

/** The distribution of the package for policy purposes. */
export type CloudsmithPolicyDistribution = {
	name?: string | null;
	slug?: string | null;
	variants?: string | null;
};

/** The version of distribution of the package for policy purposes. */
export type CloudsmithPolicyDistributionVersion = {
	/** The textual name for this version. */
	name?: string | null;
	slug?: string | null;
};

/** The EPSS score and percentile of a CVE, and where they came from. */
export type CloudsmithPolicyEPSSScore = {
	/** The probability of exploitation in the next 30 days, from 0 to 1. */
	score?: number | null;
	/** The proportion of scored CVEs with the same or a lower score, from 0 to 1. */
	percentile?: number | null;
	/** The date of the EPSS file that last changed this score or percentile. */
	modified?: string | null;
	/** The version of the EPSS model behind the latest EPSS file, e.g. v2025.03.14. Null until an EPSS file has named one. */
	model_version?: string | null;
};

export type CloudsmithPolicyHuggingfaceCard =
	| CloudsmithPolicyHuggingfaceUnknownCardTyped
	| CloudsmithPolicyHuggingfaceModelCardTyped
	| CloudsmithPolicyHuggingfaceDatasetCardTyped;

/** The dataset-card of a Huggingface package. The dataset-card is metadata specified inside the README.md file of a Huggingface model. */
export type CloudsmithPolicyHuggingfaceDatasetCard = {
	/** How the annotations for the dataset were created. Options are: 'found', 'crowdsourced', 'expert-generated', 'machine-generated', 'no-annotation', 'other'. */
	annotations_creators?: Array<string> | null;
	/** A list of the available dataset configs for the dataset. */
	config_names?: Array<string> | null;
	/** Any additional metadata fields present in the datasetcard that is not one of the well-known fields. */
	extras?: Record<string, CloudsmithJsonValue> | null;
	/** List of languages of the dataset's data or metadata. */
	language?: Array<string> | null;
	/** How the text-based data in the dataset was created. Options are: 'found', 'crowdsourced', 'expert-generated', 'machine-generated', 'other'. */
	language_creators?: Array<string> | null;
	/** The license(s) identifier(s) of this dataset, e.g. apache-2.0. */
	license?: Array<string> | null;
	/** Whether the dataset is multilingual. Options are: 'monolingual', 'multilingual', 'translation', 'other'. */
	multilinguality?: Array<string> | null;
	/** The ID of the dataset on PapersWithCode. */
	paperswithcode_id?: string | null;
	/** A human-readable name for the dataset, e.g. 'Cities and Buildings'. */
	pretty_name?: string | null;
	/** The number of examples in the dataset. Options are: 'n<1K', '1K<n<10K', '10K<n<100K', '100K<n<1M', '1M<n<10M', '10M<n<100M', '100M<n<1B', '1B<n<10B', '10B<n<100B', '100B<n<1T', 'n>1T', and 'other'. */
	size_categories?: Array<string> | null;
	/** Indicates whether the dataset is an original dataset or extended from another existing dataset. Options are: 'original' and 'extended'. */
	source_datasets?: Array<string> | null;
	/** The categories of tasks that the dataset supports. */
	task_categories?: Array<string> | null;
	/** The specific tasks that the dataset supports */
	task_ids?: Array<string> | null;
	/** JSON that describes the necessary spec for doing evaluation on the Hub. */
	train_eval_index?: CloudsmithJsonValue | null;
};

export type CloudsmithPolicyHuggingfaceDatasetCardTyped = {
	type?: string | null;
} & CloudsmithPolicyHuggingfaceDatasetCard;

/** The evaluation results of model-card of a Huggingface package. A flattened version of the evaluation results from the model card. */
export type CloudsmithPolicyHuggingfaceEvalResult = {
	/** The task identifier, e.g. image-classification. */
	task_type?: string | null;
	/** The dataset identifier, e.g.g common_voice. */
	dataset_type?: string | null;
	/** A pretty name for the dataset, e.g. Common Voice. */
	dataset_name?: string | null;
	/** The metric identifier, e.g. accuracy. */
	metric_type?: string | null;
	/** The value fo the metric, e.g. 0.95. */
	metric_value?: string | null;
	/** The pretty name of the task, e.g. Speech Recognition. */
	task_name?: string | null;
	/** The name of the dataset configuration used in `load_dataset()`. */
	dataset_config?: string | null;
	/** The split used in the `load_dataset()`. */
	dataset_split?: string | null;
	/** The revision (aka git sha) of the dataset used in `load_dataset()`. */
	dataset_revision?: string | null;
	/** The arguments passed during `Metric.compute()`. */
	dataset_args?: Record<string, CloudsmithJsonValue> | null;
	/** A pretty name for the metric, e.g. Accuracy. */
	metric_name?: string | null;
	/** The name of metric used in `load_metric()`. */
	metric_config?: string | null;
	/** The arguments passed during `Metric.compute()`. */
	metric_args?: Record<string, CloudsmithJsonValue> | null;
	/** Indicates if the metrics originate from Hugging Face's evaluation serivce. */
	verified?: boolean | null;
	/** A JWT token used to verify the metrics origin. */
	verify_token?: string | null;
	/** The name of the source of the evaluation result, e.g. Open LLM Leaderboard. */
	source_name?: string | null;
	/** The url of the source of the evalatuation result. */
	source_url?: string | null;
};

/** The files in a Huggingface model or dataset for policy purposes. */
export type CloudsmithPolicyHuggingfaceFileReference = {
	created_at?: string | null;
	file_extension?: string | null;
	/** The filename i.e 'model.safetensors'. */
	filename?: string | null;
	/** The content-addressed object ID (OID) of this file, typically a SHA256 hash. */
	oid?: string | null;
	/** The calculated storage size for the file. */
	size?: number | null;
	/** The full path of the file within the package i.e 'models/model.safetensors'. */
	path?: string | null;
};

/** Per file security-scans from Huggingface Hub for a model or dataset that has been cached into Cloudsmith. */
export type CloudsmithPolicyHuggingfaceHubScans = {
	path?: string | null;
	status?: CloudsmithStatusEnum | null;
	updated_at?: string | null;
	/** The Clam anti-virus scan information from Huggingface Hub. */
	clamav?: Record<string, CloudsmithJsonValue> | null;
	/** The Jfrog model-scan information from Huggingface Hub. */
	jfrog?: Record<string, CloudsmithJsonValue> | null;
	/** The Protect AI model-scan information from Huggingface Hub. */
	protect_ai?: Record<string, CloudsmithJsonValue> | null;
	/** The Pickle Import scan information from Huggingface Hub. */
	pickle?: Record<string, CloudsmithJsonValue> | null;
};

/** The model-card of a Huggingface package. The model-card is metadata specified inside the README.md file of a Huggingface model. */
export type CloudsmithPolicyHuggingfaceModelCard = {
	/** ('The identifier of the base model from which the model derives. This is applicable for example if your', 'model is a fine-tune or adapter of an existing model. ') */
	base_model?: Array<string> | null;
	/** The list of datasets used to train this model. */
	datasets?: Array<string> | null;
	eval_results?: Array<CloudsmithPolicyHuggingfaceEvalResult> | null;
	/** Any additional metadata fields present in the modelcard that is not one of the well-known fields. */
	extras?: Record<string, CloudsmithJsonValue> | null;
	/** List of languages of the model's training data or metadata. */
	language?: Array<string> | null;
	/** The name of the library used to create the model, e.g. keras, pytorch, etc. */
	library_name?: string | null;
	/** The license identifier of the model, e.g. apache-2.0. */
	license?: string | null;
	/** The name of the license if using license_link, e.g. Apache 2.0. */
	license_name?: string | null;
	/** The license URL for this model. */
	license_link?: string | null;
	/** List of metrics used to evaluate the model. */
	metrics?: Array<string> | null;
	/** Derived from the model-index.name attribute if it's present in the evaluation results. */
	model_name?: string | null;
	/** The pipeline tag for the model, e.g. text-classification, image-classification, etc. */
	pipeline_tag?: string | null;
	/** List of freeform tags to describe the model. */
	tags?: Array<string> | null;
};

export type CloudsmithPolicyHuggingfaceModelCardTyped = {
	type?: string | null;
} & CloudsmithPolicyHuggingfaceModelCard;

/** The details of a Huggingface package for policy purposes. This extends the common package fields with Huggingface-specific fields including the model/dataset-card data. */
export type CloudsmithPolicyHuggingfacePackage = {
	architectures?: Array<CloudsmithPolicyArchitecture> | null;
	card?: CloudsmithPolicyHuggingfaceCard | null;
	/** A textual description of this package. */
	description?: string | null;
	files?: Array<CloudsmithPolicyHuggingfaceFileReference> | null;
	format?: string | null;
	indexed?: boolean | null;
	/** Whether the package is cached in the repository or proxied from an upstream */
	is_local?: boolean | null;
	/** The last time the package was downloaded. */
	last_downloaded_at?: string | null;
	license?: CloudsmithPolicyPackageLicense | null;
	/** The name of this package. */
	name?: string | null;
	num_files?: number | null;
	package_type?: CloudsmithPackageTypeEnum | null;
	/** The datetime the security scanning was completed. */
	security_scan_completed_at?: string | null;
	/** The datetime the security scanning was started. */
	security_scan_started_at?: string | null;
	security_scan_status?: CloudsmithSecurityScanStatusEnum | null;
	/** The datetime the security scanning status was updated. */
	security_scan_status_updated_at?: string | null;
	/** The calculated size of the package. */
	size?: number | null;
	/** The public unique identifier for the package. */
	slug?: string | null;
	slug_perm?: string | null;
	/** A one-liner synopsis of this package. */
	summary?: string | null;
	tags?: Array<CloudsmithPolicyPackageTag> | null;
	/** The date this package was uploaded. */
	uploaded_at?: string | null;
	uploader?: CloudsmithPolicyUploader | null;
	/** Additional information in the form of arbitrary metadata that may be copied or added from the upstream source during upstream caching. For example the published at timestamp, or attestations etc. */
	upstream_metadata?: CloudsmithPolicyUpstreamMetadata | null;
	/** The raw version for this package. */
	version?: string | null;
};

export type CloudsmithPolicyHuggingfacePackageTyped = {
	format?: string | null;
} & CloudsmithPolicyHuggingfacePackage;

export type CloudsmithPolicyHuggingfaceSecurity = {
	/** Whether security data is available for this Huggingface package. * `UNAVAILABLE` - Unavailable * `PARTIAL` - Partially complete * `COMPLETE` - Complete */
	availability?: CloudsmithAvailabilityEnum | null;
	/** If data is available, the overall summary of the scan results. Result precedence from highest to lowest is: UNSAFE > CAUTION > UNKNOWN > QUEUED > SAFE. * `UNSAFE` - Unsafe * `UNKNOWN` - Unknown * `QUEUED` - Queued * `SAFE` - Safe * `CAUTION` - Caution */
	scan_summary?: CloudsmithScanSummaryEnum | null;
	/** The scan details for any file that is NOT reported as SAFE will be included in this list. */
	scan_details?: Array<CloudsmithPolicyHuggingfaceHubScans> | null;
	source?: CloudsmithPolicyHuggingfaceSecuritySourceEnum | null;
};

/** * `HUGGINGFACE_HUB` - Hugging Face Hub */
export type CloudsmithPolicyHuggingfaceSecuritySourceEnum = string;

export type CloudsmithPolicyHuggingfaceUnknownCardTyped = {
	type?: string | null;
};

/** Read-only serializer for Artifact model in policy input context. */
export type CloudsmithPolicyIdentity = {
	purl?: string | null;
	namespace?: string | null;
	name?: string | null;
	version?: string | null;
	qualifiers?: CloudsmithJsonValue | null;
	subpath?: string | null;
	format?: string | null;
	checksum_md5?: string | null;
	checksum_sha1?: string | null;
	checksum_sha256?: string | null;
	checksum_sha512?: string | null;
};

/** Serializer for policy input. */
export type CloudsmithPolicyInput = {
	v0?: CloudsmithPolicyInputV0 | null;
	preview?: CloudsmithPolicyInputPreview | null;
};

/** Serializer for preview policy input. Preview carries input that isn't in a versioned schema yet, and may change shape before it graduates into one. */
export type CloudsmithPolicyInputPreview = {
	package?: CloudsmithPolicyInputPreviewPackage | null;
};

/** Serializer for the preview package policy input. */
export type CloudsmithPolicyInputPreviewPackage = {
	vulnerabilities?: CloudsmithPolicyInputPreviewVulnerabilities | null;
};

/** Serializer for the preview package vulnerabilities policy input. */
export type CloudsmithPolicyInputPreviewVulnerabilities = {
	/** The package's matched OSV records and their aliases and upstreams, grouped by the flaw they describe and keyed on the group key: a CVE where one exists, else the record's ID. An alias or upstream is only listed in groups a matched record is in. */
	groups?: { [key: string]: CloudsmithPolicyVulnerabilityGroup } | null;
};

/** Serializer for V0 policy input. */
export type CloudsmithPolicyInputV0 = {
	package?: CloudsmithPolicyPolymorphicPackage | null;
	repository?: CloudsmithPolicyRepository | null;
	workspace?: CloudsmithPolicyWorkspace | null;
	identity?: CloudsmithPolicyIdentity | null;
	metadata?: Array<CloudsmithPolicyArtifactMetadata> | null;
	upstream?: CloudsmithJsonValue | null;
	osv?: Array<CloudsmithPolicyOSVVulnerability> | null;
	security_scan?: CloudsmithJsonValue | null;
	vulnerabilities?: Array<CloudsmithPolicyAdvisory> | null;
	model_security?: CloudsmithPolicyHuggingfaceSecurity | null;
	/** Raw SBOM data in CycloneDX format, generated by Cloudsmith. Only available for supported Docker/OCI images. */
	sbom?: CloudsmithJsonValue | null;
};

/** The details of a Maven package for policy purposes. This extends the common package fields with the group ID, which together with ``name`` (the artifact ID) identifies a Maven package. */
export type CloudsmithPolicyMavenPackage = {
	architectures?: Array<CloudsmithPolicyArchitecture> | null;
	checksum_md5?: string | null;
	checksum_sha1?: string | null;
	checksum_sha256?: string | null;
	checksum_sha512?: string | null;
	/** A textual description of this package. */
	description?: string | null;
	distro?: CloudsmithPolicyDistribution | null;
	distro_version?: CloudsmithPolicyDistributionVersion | null;
	/** The epoch of the package version (if any). */
	epoch?: number | null;
	extension?: string | null;
	filename?: string | null;
	files?: Array<CloudsmithPolicyPackageFile> | null;
	format?: string | null;
	/** The Maven group ID, e.g. org.apache.commons. Together with name (the artifact ID) this identifies the package. */
	group?: string | null;
	indexed?: boolean | null;
	/** Whether the package is cached in the repository or proxied from an upstream */
	is_local?: boolean | null;
	/** The last time the package was downloaded. */
	last_downloaded_at?: string | null;
	license?: CloudsmithPolicyPackageLicense | null;
	/** The name of this package. */
	name?: string | null;
	num_files?: number | null;
	package_type?: CloudsmithPackageTypeEnum | null;
	/** The release of the package version (if any). */
	release?: string | null;
	/** The datetime the security scanning was completed. */
	security_scan_completed_at?: string | null;
	/** The datetime the security scanning was started. */
	security_scan_started_at?: string | null;
	security_scan_status?: CloudsmithSecurityScanStatusEnum | null;
	/** The datetime the security scanning status was updated. */
	security_scan_status_updated_at?: string | null;
	/** The calculated size of the package. */
	size?: number | null;
	/** The public unique identifier for the package. */
	slug?: string | null;
	slug_perm?: string | null;
	subtype?: string | null;
	/** A one-liner synopsis of this package. */
	summary?: string | null;
	tags?: Array<CloudsmithPolicyPackageTag> | null;
	/** The date this package was uploaded. */
	uploaded_at?: string | null;
	uploader?: CloudsmithPolicyUploader | null;
	/** Additional information in the form of arbitrary metadata that may be copied or added from the upstream source during upstream caching. For example the published at timestamp, or attestations etc. */
	upstream_metadata?: CloudsmithPolicyUpstreamMetadata | null;
	/** The raw version for this package. */
	version?: string | null;
};

export type CloudsmithPolicyMavenPackageTyped = {
	format?: string | null;
} & CloudsmithPolicyMavenPackage;

/** An object which describes the versions of a package which a vulnerability affects. The `affected` field in the OSV schema is described in detail at https://ossf.github.io/osv-schema/#affected-fields. */
export type CloudsmithPolicyOSVAffected = {
	/** a JSON object holding additional information about the vulnerability as defined by the database from which the record was obtained. The meaning of the values within the object is entirely defined by the database. In general, the canonical database for a particular ecosystem should record its… */
	database_specific?: CloudsmithJsonValue | null;
	/** A JSON object holding additional information about the vulnerability as defined by the ecosystem for which the record applies. The meaning of the values within the object is entirely defined by the ecosystem. For example, the Go ecosystem includes here information about the affected functions… */
	ecosystem_specific?: CloudsmithJsonValue | null;
	package?: CloudsmithPolicyOSVPackage | null;
	/** The affected object’s ranges field is a JSON array of objects describing the affected ranges of versions. In the range object, the type property is required. It specifies the type of version range being recorded and defines the interpretation of the events object’s introduced, fixed, and any… */
	ranges?: CloudsmithJsonValue | null;
	severity?: Array<CloudsmithPolicyOSVSeverity> | null;
	versions?: Array<string> | null;
};

/** Identifies the affected code library or command provided by the package. The OSV package field is described in detail at https://ossf.github.io/osv-schema/#affectedpackage-field. */
export type CloudsmithPolicyOSVPackage = {
	/** The overall library ecosystem which package belongs to. */
	ecosystem?: string | null;
	/** The library within the overall ecosystem. Note that the semantics of this field depend on the ecosystem. */
	name?: string | null;
	/** A string following the Package URL specification that identifies the package, without the @version component. */
	purl?: string | null;
};

/** Describes the severity of a vulnerability using one or more quantitative scoring methods. */
export type CloudsmithPolicyOSVSeverity = {
	/** The type of severity being described. The type indicates how the associated score should be interpreted. * `Ubuntu` - An "Ubuntu" severity type indicates that the associated score is a lowercased string representing the Ubuntu priority. If a severity has this type, the associated "score" will be… */
	type?: CloudsmithPolicyOSVSeverityTypeEnum | null;
	/** The score of the vulnerability. This should be interpreted differently depending on the severity type. */
	score?: string | null;
	/** A pre-calculated numerical score (added as a convenience by Cloudsmith) for CVSS severity types, based on the CVSS vector provided by OSV. For the UBUNTU severity type, this field is null. */
	numerical_score?: number | null;
	/** The origin of the severity score (NVD, CNA, or SELF). SELF is implied when the source is not provided. * `NVD` - The score was assigned by the National Vulnerability Database (NVD). * `CNA` - The score was assigned by a CVE Numbering Authority (CNA). * `SELF` - The score was assigned by the… */
	source?: CloudsmithPolicyOSVSeveritySourceEnum | null;
};

/** * `NVD` - The score was assigned by the National Vulnerability Database (NVD). * `CNA` - The score was assigned by a CVE Numbering Authority (CNA). * `SELF` - The score was assigned by the record's own database. */
export type CloudsmithPolicyOSVSeveritySourceEnum = string;

/** * `Ubuntu` - An "Ubuntu" severity type indicates that the associated score is a lowercased string representing the Ubuntu priority. If a severity has this type, the associated "score" will be one of "negligible", "low", "medium", "high", or "critical". See… */
export type CloudsmithPolicyOSVSeverityTypeEnum = string;

/** A Vulnerability from the OSV data set which has been matched to the package in Cloudsmith. The OSV schema is described in detail at https://ossf.github.io/osv-schema/. */
export type CloudsmithPolicyOSVVulnerability = {
	affected?: Array<CloudsmithPolicyOSVAffected> | null;
	/** A list of IDs of the same vulnerability in other databases. This allows one database to claim that its own entry describes the same vulnerability as one or more entries in other databases. Note that the vulnerability IDs referenced here may or may not exist in the overall data set. Aliases… */
	aliases?: Array<string> | null;
	/** A JSON array providing a way to give credit for the discovery, confirmation, patch, or other events in the life cycle of a vulnerability. Each of the objects in the credits array must contain at minimum a name field specifying the name of the individual or entity being credited, using whatever… */
	credits?: CloudsmithJsonValue | null;
	/** Additional information about the vulnerability as defined by the database from which the record was obtained. This is a JSON object with unspecified fields, and the meaning of the values within the object is entirely defined by the database. */
	database_specific?: CloudsmithJsonValue | null;
	/** Additional English textual details about the vulnerability. This field contains CommonMark markdown (a subset of GitHub-Flavored Markdown). */
	details?: string | null;
	id?: string | null;
	/** The time the osv.dev vulnerability entry was last modified. */
	modified?: string | null;
	/** The time the entry should be considered to have been published */
	published?: string | null;
	/** a list of JSON objects describing references. Each object has a string field type specifying the type of reference, and a string field url. The url is the fully-qualified URL (including the scheme, typically “https://”) linking to additional information, advisories, issue tracker entries, and so… */
	references?: CloudsmithJsonValue | null;
	/** A list of closely related vulnerabilities, such as a similar but completely different vulnerability or cases that do not satisfy the strict definition of aliases or upstream. Related vulnerabilities are symmetric but not transitive. */
	related?: Array<string> | null;
	/** The version of the OSV schema a particular vulnerability was exported with. The value should be a string matching the OSV Schema version, which follows the SemVer 2.0.0 format, with no leading “v” prefix. If no value is specified, it should be assumed to be 1.0.0, matching version 1.0 of the OSV… */
	schema_version?: string | null;
	severity?: Array<CloudsmithPolicyOSVSeverity> | null;
	/** A one-line, English textual summary of the vulnerability. It is recommended that this field be kept short, on the order of no more than 120 characters. */
	summary?: string | null;
	/** A list of IDs of upstream vulnerabilities that are referred to by the vulnerability entry. For example, a downstream package ecosystem (such as a Linux distribution) may issue its own advisories that include (possibly multiple) upstream vulnerabilities. Upstream should be considered transitive… */
	upstream?: Array<string> | null;
	/** The time the entry should be considered to have been withdrawn. If the field is missing, then the entry has not been withdrawn. Any rationale for why the vulnerability has been withdrawn should go into the summary text. */
	withdrawn?: string | null;
};

/** The SPDX license associated with a package for policy purposes. */
export type CloudsmithPolicyOssLicense = {
	full_name?: string | null;
	license_text?: string | null;
	license_url?: string | null;
	osi_approved?: boolean | null;
	spdx_identifier?: string | null;
	spdx_license?: boolean | null;
	spdx_template?: string | null;
	spdx_details_url?: string | null;
	is_deprecated?: boolean | null;
};

/** The details of the package for policy purposes. */
export type CloudsmithPolicyPackage = {
	architectures?: Array<CloudsmithPolicyArchitecture> | null;
	checksum_md5?: string | null;
	checksum_sha1?: string | null;
	checksum_sha256?: string | null;
	checksum_sha512?: string | null;
	/** A textual description of this package. */
	description?: string | null;
	distro?: CloudsmithPolicyDistribution | null;
	distro_version?: CloudsmithPolicyDistributionVersion | null;
	/** The epoch of the package version (if any). */
	epoch?: number | null;
	extension?: string | null;
	filename?: string | null;
	files?: Array<CloudsmithPolicyPackageFile> | null;
	format?: string | null;
	indexed?: boolean | null;
	/** Whether the package is cached in the repository or proxied from an upstream */
	is_local?: boolean | null;
	/** The last time the package was downloaded. */
	last_downloaded_at?: string | null;
	license?: CloudsmithPolicyPackageLicense | null;
	/** The name of this package. */
	name?: string | null;
	num_files?: number | null;
	package_type?: CloudsmithPackageTypeEnum | null;
	/** The release of the package version (if any). */
	release?: string | null;
	/** The datetime the security scanning was completed. */
	security_scan_completed_at?: string | null;
	/** The datetime the security scanning was started. */
	security_scan_started_at?: string | null;
	security_scan_status?: CloudsmithSecurityScanStatusEnum | null;
	/** The datetime the security scanning status was updated. */
	security_scan_status_updated_at?: string | null;
	/** The calculated size of the package. */
	size?: number | null;
	/** The public unique identifier for the package. */
	slug?: string | null;
	slug_perm?: string | null;
	subtype?: string | null;
	/** A one-liner synopsis of this package. */
	summary?: string | null;
	tags?: Array<CloudsmithPolicyPackageTag> | null;
	/** The date this package was uploaded. */
	uploaded_at?: string | null;
	uploader?: CloudsmithPolicyUploader | null;
	/** Additional information in the form of arbitrary metadata that may be copied or added from the upstream source during upstream caching. For example the published at timestamp, or attestations etc. */
	upstream_metadata?: CloudsmithPolicyUpstreamMetadata | null;
	/** The raw version for this package. */
	version?: string | null;
};

/** The package files for policy purposes. */
export type CloudsmithPolicyPackageFile = {
	checksum_md5?: string | null;
	checksum_sha1?: string | null;
	checksum_sha256?: string | null;
	checksum_sha512?: string | null;
	filename?: string | null;
	/** Check if this is a primary package file (has no tag). */
	is_primary?: boolean | null;
	/** The calculated size of the file. */
	size?: number | null;
	slug_perm?: string | null;
	/** Freeform descriptor that describes what the file is. */
	tag?: string | null;
};

/** The licensing details of a package. */
export type CloudsmithPolicyPackageLicense = {
	/** The raw license as defined by the uploaded of this package. */
	raw_license?: string | null;
	/** The relative path of the file within the package which contains its license. */
	raw_license_file_path?: string | null;
	raw_license_file_contents?: CloudsmithPolicyPackageLicenseFileContents | null;
	/** The license URL of this package. */
	license_url?: string | null;
	oss_license?: CloudsmithPolicyOssLicense | null;
	source?: CloudsmithLicenseSourceEnum | null;
	match?: CloudsmithLicenseMatchTypeEnum | null;
	/** The similarity (expressed as a percentage) between the license name provided within metadata and a valid SPDX license. */
	similarity?: number | null;
	override?: CloudsmithLicenseOverrideEnum | null;
};

/** The raw text contents of the license. */
export type CloudsmithPolicyPackageLicenseFileContents = {
	sha256?: string | null;
	raw_text?: string | null;
};

/** A package tag that labels packages with additional information. */
export type CloudsmithPolicyPackageTag = {
	/** The date this tag was created. */
	created_at?: string | null;
	/** If true, the tag is immutable and cannot be (normally) removed. */
	is_immutable?: boolean | null;
	/** The name for the tag. */
	name?: string | null;
	source?: CloudsmithPackageTagSourceTypeEnum | null;
	tag_type?: CloudsmithPackageTagTypeEnum | null;
};

export type CloudsmithPolicyPackageTyped = {
	format?: string | null;
} & CloudsmithPolicyPackage;

export type CloudsmithPolicyPolymorphicPackage =
	| CloudsmithPolicyPackageTyped
	| CloudsmithPolicyHuggingfacePackageTyped
	| CloudsmithPolicyMavenPackageTyped
	| CloudsmithPolicySkillsPackageTyped;

/** The details of the package repository for policy purposes. */
export type CloudsmithPolicyRepository = {
	created_at?: string | null;
	/** A description of the repository's purpose/contents. */
	description?: string | null;
	ecdsa_keys?: Array<CloudsmithPolicyRepositoryEcdsaKey> | null;
	gpg_keys?: Array<CloudsmithPolicyRepositoryGpgKey> | null;
	/** A descriptive name for the repository. */
	name?: string | null;
	open_source_license?: string | null;
	repository_type?: CloudsmithRepositoryTypeEnum | null;
	/** The slug identifies the repository in URIs. */
	slug?: string | null;
	/** The slug_perm immutably identifies the repository. It will never change once a repository has been created. */
	slug_perm?: string | null;
	storage_region?: string | null;
};

/** An ECDSA key used to sign repository contents. */
export type CloudsmithPolicyRepositoryEcdsaKey = {
	/** If selected this is the active key for this repository. */
	active?: boolean | null;
	created_at?: string | null;
	/** If selected this is the default key for this repository. */
	default?: boolean | null;
	fingerprint_short?: string | null;
	/** The long identifier used by ECDSA for this key. */
	fingerprint?: string | null;
	/** The public key given to repository users. */
	public_key?: string | null;
	/** The SSH fingerprint used by ECDSA for this key. */
	ssh_fingerprint?: string | null;
};

/** A GPG key used to sign repository contents. */
export type CloudsmithPolicyRepositoryGpgKey = {
	/** If selected this is the active key for this repository. */
	active?: boolean | null;
	comment?: string | null;
	created_at?: string | null;
	/** If selected this is the default key for this repository. */
	default?: boolean | null;
	fingerprint_short?: string | null;
	/** The long identifier used by GPG for this key. */
	fingerprint?: string | null;
	/** The public key given to repository users. */
	public_key?: string | null;
};

/** The details of an AI skills package for policy purposes. Adds what a Claude Code plugin bundles; `plugin` is null for a single skill, and `subtype` is "plugin" or "skill". */
export type CloudsmithPolicySkillsPackage = {
	architectures?: Array<CloudsmithPolicyArchitecture> | null;
	checksum_md5?: string | null;
	checksum_sha1?: string | null;
	checksum_sha256?: string | null;
	checksum_sha512?: string | null;
	/** A textual description of this package. */
	description?: string | null;
	distro?: CloudsmithPolicyDistribution | null;
	distro_version?: CloudsmithPolicyDistributionVersion | null;
	/** The epoch of the package version (if any). */
	epoch?: number | null;
	extension?: string | null;
	filename?: string | null;
	files?: Array<CloudsmithPolicyPackageFile> | null;
	format?: string | null;
	indexed?: boolean | null;
	/** Whether the package is cached in the repository or proxied from an upstream */
	is_local?: boolean | null;
	/** The last time the package was downloaded. */
	last_downloaded_at?: string | null;
	license?: CloudsmithPolicyPackageLicense | null;
	/** The name of this package. */
	name?: string | null;
	num_files?: number | null;
	package_type?: CloudsmithPackageTypeEnum | null;
	plugin?: CloudsmithPolicySkillsPlugin | null;
	/** The release of the package version (if any). */
	release?: string | null;
	/** The datetime the security scanning was completed. */
	security_scan_completed_at?: string | null;
	/** The datetime the security scanning was started. */
	security_scan_started_at?: string | null;
	security_scan_status?: CloudsmithSecurityScanStatusEnum | null;
	/** The datetime the security scanning status was updated. */
	security_scan_status_updated_at?: string | null;
	/** The calculated size of the package. */
	size?: number | null;
	/** The public unique identifier for the package. */
	slug?: string | null;
	slug_perm?: string | null;
	/** Distinguish skills from plugins in shared/cross-format package listings and policies. */
	subtype?: CloudsmithSubtypeEnum | null;
	/** A one-liner synopsis of this package. */
	summary?: string | null;
	tags?: Array<CloudsmithPolicyPackageTag> | null;
	/** The date this package was uploaded. */
	uploaded_at?: string | null;
	uploader?: CloudsmithPolicyUploader | null;
	/** Additional information in the form of arbitrary metadata that may be copied or added from the upstream source during upstream caching. For example the published at timestamp, or attestations etc. */
	upstream_metadata?: CloudsmithPolicyUpstreamMetadata | null;
	/** The raw version for this package. */
	version?: string | null;
};

export type CloudsmithPolicySkillsPackageTyped = {
	format?: string | null;
} & CloudsmithPolicySkillsPackage;

/** What a Claude Code plugin bundles, for policy purposes. `hooks`, `mcp_servers`, `lsp_servers`, `monitors` and `executables` run code on the user's machine once the plugin is enabled. They are detected on a best-effort basis, so a policy that must not allow code should match `subtype == "plugin"`… */
export type CloudsmithPolicySkillsPlugin = {
	skills?: Array<string> | null;
	agents?: Array<string> | null;
	commands?: Array<string> | null;
	output_styles?: Array<string> | null;
	workflows?: Array<string> | null;
	hooks?: boolean | null;
	mcp_servers?: boolean | null;
	lsp_servers?: boolean | null;
	monitors?: boolean | null;
	executables?: boolean | null;
};

/** The package uploader for policy puposes. */
export type CloudsmithPolicyUploader = {
	/** Your email address that we use to contact you. This is only visible to you. */
	email?: string | null;
	first_name?: string | null;
	last_name?: string | null;
	slug?: string | null;
	slug_perm?: string | null;
	/** The teams the uploader belongs to in the package's workspace. Only present when the policy reads it, and empty when the input is serialized without a workspace. */
	teams?: Array<CloudsmithPolicyUploaderTeam> | null;
};

/** A team the package uploader belongs to, for policy purposes. */
export type CloudsmithPolicyUploaderTeam = {
	slug?: string | null;
	slug_perm?: string | null;
	role?: string | null;
};

/** The upstream metadata associated with a package. */
export type CloudsmithPolicyUpstreamMetadata = {
	published_at?: string | null;
};

/** A single finding emitted by the validate endpoint. */
export type CloudsmithPolicyValidateFinding = {
	/** Finding severity. Currently always 'error'. */
	severity?: string | null;
	/** Machine-readable finding code (e.g. 'rego_type_error', 'policy_compile_error'). */
	code?: string | null;
	/** Human-readable finding message. */
	message?: string | null;
	/** 1-indexed line number in the source, if known. */
	line?: number | null;
};

/** Response body for POST .../policies/validate/. */
export type CloudsmithPolicyValidateResponse = {
	/** True when no finding has severity 'error'. */
	is_valid?: boolean | null;
	findings?: Array<CloudsmithPolicyValidateFinding> | null;
	/** Full raw OPA output; empty when the policy is valid. */
	raw?: string | null;
};

/** The OSV records matched to a package that describe one flaw. */
export type CloudsmithPolicyVulnerabilityGroup = {
	/** The IDs of the package's matched OSV records in this group, and of their aliases and upstreams in it. */
	ids?: Array<string> | null;
	/** The EPSS score of the group's CVE. Omitted when the group isn't keyed on a CVE, or the CVE has no current score. */
	epss?: CloudsmithPolicyEPSSScore | null;
};

/** Representation of a Workspace used in Policy input. */
export type CloudsmithPolicyWorkspace = {
	created_at?: string | null;
	/** The country your workspace is based in. * `AF` - Afghanistan * `AX` - Åland Islands * `AL` - Albania * `DZ` - Algeria * `AS` - American Samoa * `AD` - Andorra * `AO` - Angola * `AI` - Anguilla * `AQ` - Antarctica * `AG` - Antigua and Barbuda * `AR` - Argentina * `AM` - Armenia * `AW` - Aruba *… */
	country?: CloudsmithCountryEnum | null;
	/** The city/town/area your workspace is based in. */
	location?: string | null;
	/** A descriptive name for your workspace. */
	name?: string | null;
	slug?: string | null;
	slug_perm?: string | null;
	/** A short public descriptive for your workspace. */
	tagline?: string | null;
};

export type CloudsmithProviderSettings = {
	/** The set of claims that any received tokens from the provider must contain to authenticate as the configured service account. */
	claims?: Record<string, CloudsmithJsonValue> | null;
	/** Whether the provider settings should be used for incoming OIDC requests. */
	enabled?: boolean | null;
	/** The manually uploaded JWKS, for providers we do not have remote access to. */
	jwks?: Record<string, CloudsmithJsonValue> | null;
	/** The OIDC claim to use for mapping to service accounts in dynamic_mappings. Note: This field and the dynamic mappings feature are still in early access. Breaking changes are possible as we receive feedback on this feature. */
	mapping_claim?: string | null;
	/** The name of the provider settings are being configured for */
	name?: string | null;
	/** The URL from the provider that serves as the base for the OpenID configuration. For local providers with an uploaded JWKS, this is the expected issuer. For example, if the OpenID configuration is available at https://token.actions.githubusercontent.com/.well-known/openid-configuration, the… */
	provider_url?: string | null;
	/** The service accounts associated with these provider settings. */
	service_accounts?: Array<string> | null;
	/** The slug of the provider settings */
	slug?: string | null;
	/** The unique, immutable identifier of the provider settings. */
	slug_perm?: string | null;
};

export type CloudsmithProviderSettingsWrite = {
	/** The set of claims that any received tokens from the provider must contain to authenticate as the configured service account. */
	claims?: Record<string, CloudsmithJsonValue> | null;
	/** The dynamic mappings of `mapping_claim` values to service accounts. Cannot be provided if `service_accounts` is also set. Note: This field and the dynamic mappings feature are still in early access. Breaking changes are possible as we receive feedback on this feature. */
	dynamic_mappings?: Array<CloudsmithDynamicMapping> | null;
	/** Whether the provider settings should be used for incoming OIDC requests. */
	enabled?: boolean | null;
	/** The manually uploaded JWKS, for providers we do not have remote access to. */
	jwks?: Record<string, CloudsmithJsonValue> | null;
	/** The OIDC claim to use for mapping to service accounts in dynamic_mappings. Cannot be provided if `service_accounts` is also set. Note: This field and the dynamic mappings feature are still in early access. Breaking changes are possible as we receive feedback on this feature. */
	mapping_claim?: string | null;
	/** The name of the provider settings are being configured for */
	name?: string | null;
	/** The URL from the provider that serves as the base for the OpenID configuration. For local providers with an uploaded JWKS, this is the expected issuer. For example, if the OpenID configuration is available at https://token.actions.githubusercontent.com/.well-known/openid-configuration, the… */
	provider_url?: string | null;
	/** The service accounts associated with these provider settings. Cannot be provided if `mapping_claim` or `dynamic_mappings` are specified. */
	service_accounts?: Array<string> | null;
	/** The slug of the provider settings */
	slug?: string | null;
	/** The unique, immutable identifier of the provider settings. */
	slug_perm?: string | null;
};

export type CloudsmithPythonPackageUpload = {
	architectures?: Array<CloudsmithArchitecture> | null;
	cdn_url?: string | null;
	checksum_md5?: string | null;
	checksum_sha1?: string | null;
	checksum_sha256?: string | null;
	checksum_sha512?: string | null;
	/** A checksum of all of the package's dependencies. */
	dependencies_checksum_md5?: string | null;
	dependencies_url?: string | null;
	/** A textual description of this package. */
	description?: string | null;
	display_name?: string | null;
	/** Where the package originated, for example: 'upstream' (proxied/cached from a configured upstream), 'connected_repository' (blended in from a connected target repository), or 'manual_upload' (uploaded directly to Cloudsmith). */
	display_source?: string | null;
	distro?: CloudsmithDistribution | null;
	distro_version?: CloudsmithDistributionVersion | null;
	downloads?: number | null;
	/** The epoch of the package version (if any). */
	epoch?: number | null;
	extension?: string | null;
	filename?: string | null;
	files?: Array<CloudsmithPackageFile> | null;
	format?: string | null;
	format_url?: string | null;
	/** Amount of storage that will be freed if this package is deleted */
	freeable_storage?: number | null;
	fully_qualified_name?: string | null;
	/** Unique and permanent identifier for the package. */
	identifier_perm?: string | null;
	/** Return a map of identifier field names and their values. */
	identifiers?: { [key: string]: string | null } | null;
	indexed?: boolean | null;
	is_cancellable?: boolean | null;
	is_copyable?: boolean | null;
	is_deleteable?: boolean | null;
	is_downloadable?: boolean | null;
	is_hidden?: boolean | null;
	is_moveable?: boolean | null;
	is_quarantinable?: boolean | null;
	is_quarantined?: boolean | null;
	is_resyncable?: boolean | null;
	/** Deprecated. Whether the package can be scanned for vulnerabilities. */
	is_security_scannable?: boolean | null;
	is_sync_awaiting?: boolean | null;
	is_sync_completed?: boolean | null;
	is_sync_failed?: boolean | null;
	is_sync_in_flight?: boolean | null;
	is_sync_in_progress?: boolean | null;
	/** The license of this package. */
	license?: string | null;
	/** The name of this package. */
	name?: string | null;
	namespace?: string | null;
	namespace_url?: string | null;
	num_files?: number | null;
	origin_repository?: string | null;
	origin_repository_url?: string | null;
	/** Whether the package's SPDX license is OSI-approved. */
	osi_approved?: boolean | null;
	/** The type of package contents. */
	package_type?: number | null;
	/** Whether or not the package has violated any policy. */
	policy_violated?: boolean | null;
	/** The raw license string. */
	raw_license?: string | null;
	/** The release of the package version (if any). */
	release?: string | null;
	/** The release notes for this package (if any). */
	release_notes?: string | null;
	repository?: string | null;
	repository_url?: string | null;
	/** Deprecated. The datetime the security scanning was completed. */
	security_scan_completed_at?: string | null;
	/** Deprecated. The datetime the security scanning was started. */
	security_scan_started_at?: string | null;
	/** Deprecated. The status of security scanning for the package. */
	security_scan_status?: string | null;
	/** Deprecated. The datetime the security scanning status was updated. */
	security_scan_status_updated_at?: string | null;
	self_html_url?: string | null;
	self_url?: string | null;
	self_webapp_url?: string | null;
	signature_url?: string | null;
	/** The calculated size of the package. */
	size?: number | null;
	/** The public unique identifier for the package. */
	slug?: string | null;
	slug_perm?: string | null;
	/** The SPDX license identifier for this package. */
	spdx_license?: string | null;
	/** The synchronisation (in progress) stage of the package. */
	stage?: number | null;
	stage_str?: string | null;
	/** The datetime the package stage was updated at. */
	stage_updated_at?: string | null;
	/** The synchronisation status of the package. */
	status?: number | null;
	/** A textual description for the synchronous status reason (if any */
	status_reason?: string | null;
	status_str?: string | null;
	/** The datetime the package status was updated at. */
	status_updated_at?: string | null;
	status_url?: string | null;
	/** Absolute store path for the package, including store hash and name. */
	store_path?: string | null;
	subtype?: string | null;
	/** A one-liner synopsis of this package. */
	summary?: string | null;
	/** The datetime the package sync was finished at. */
	sync_finished_at?: string | null;
	/** Synchronisation progress (from 0-100) */
	sync_progress?: number | null;
	tags_automatic?: CloudsmithTags | null;
	tags_immutable?: CloudsmithTags | null;
	/** All static tags on the package, grouped by context. Static tags are derived from the package's properties at request time and carry a 'context' (rather than a tag type). Includes format-specific badges and the package's architecture, subtype, and extension. */
	tags_static?: { [key: string]: Array<string> } | null;
	type_display?: string | null;
	/** The date this package was uploaded. */
	uploaded_at?: string | null;
	uploader?: string | null;
	uploader_url?: string | null;
	/** The raw version for this package. */
	version?: string | null;
	version_orig?: string | null;
	/** Deprecated. The URL of the package's vulnerability scan results. */
	vulnerability_scan_results_url?: string | null;
};

export type CloudsmithPythonUpstream = {
	/** The authentication mode to use when accessing this upstream. */
	auth_mode?: string | null;
	/** Secret to provide with requests to upstream. */
	auth_secret?: string | null;
	/** Username to provide with requests to upstream. */
	auth_username?: string | null;
	/** Whether the upstream is available for use. */
	available?: boolean | null;
	/** Whether the upstream can be reindexed. */
	can_reindex?: boolean | null;
	/** The datetime the upstream source was created. */
	created_at?: string | null;
	disable_reason?: string | null;
	/** Human-readable explanation of why this upstream is disabled */
	disable_reason_text?: string | null;
	/** The key for extra header #1 to send to upstream. */
	extra_header_1?: string | null;
	/** The key for extra header #2 to send to upstream. */
	extra_header_2?: string | null;
	/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
	extra_value_1?: string | null;
	/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
	extra_value_2?: string | null;
	/** Whether the upstream has failed signature verification. */
	has_failed_signature_verification?: boolean | null;
	/** The number of packages available in this upstream source */
	index_package_count?: number | null;
	/** The current indexing status of this upstream source */
	index_status?: string | null;
	/** Whether or not this upstream is active and ready for requests. */
	is_active?: boolean | null;
	/** The last time this upstream source was indexed */
	last_indexed?: string | null;
	/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
	mode?: string | null;
	/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
	name?: string | null;
	/** When true, this upstream source is pending validation. */
	pending_validation?: boolean | null;
	/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
	priority?: number | null;
	slug_perm?: string | null;
	/** Trust level allows for control of the visibility of upstream artifacts to native package managers. Where supported by formats, the default level (untrusted) is recommended for all upstreams, and helps to safeguard against common dependency confusion attack vectors. */
	trust_level?: string | null;
	updated_at?: string | null;
	/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
	upstream_url?: string | null;
	/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
	verify_ssl?: boolean | null;
};

export type CloudsmithQuota = {
	usage?: CloudsmithUsageFieldset | null;
};

export type CloudsmithQuotaHistory = {
	history?: Array<CloudsmithHistory> | null;
};

export type CloudsmithRateCheck = {
	/** The time in seconds that you are suggested to wait until the next request in order to avoid consuming too much within the rate limit window. */
	interval?: number | null;
	/** The maximum number of requests that you are permitted to send per hour */
	limit?: number | null;
	/** The number of requests that are remaining in the current rate limit window */
	remaining?: number | null;
	/** The UTC epoch timestamp at which the current rate limit window will reset */
	reset?: number | null;
	/** The ISO 8601 datetime at which the current rate limit window will reset */
	reset_iso_8601?: string | null;
	/** If true, throttling is currently being enforced. */
	throttled?: boolean | null;
};

export type CloudsmithRawPackageUpload = {
	architectures?: Array<CloudsmithArchitecture> | null;
	cdn_url?: string | null;
	checksum_md5?: string | null;
	checksum_sha1?: string | null;
	checksum_sha256?: string | null;
	checksum_sha512?: string | null;
	/** A checksum of all of the package's dependencies. */
	dependencies_checksum_md5?: string | null;
	dependencies_url?: string | null;
	/** A textual description of this package. */
	description?: string | null;
	display_name?: string | null;
	/** Where the package originated, for example: 'upstream' (proxied/cached from a configured upstream), 'connected_repository' (blended in from a connected target repository), or 'manual_upload' (uploaded directly to Cloudsmith). */
	display_source?: string | null;
	distro?: CloudsmithDistribution | null;
	distro_version?: CloudsmithDistributionVersion | null;
	downloads?: number | null;
	/** The epoch of the package version (if any). */
	epoch?: number | null;
	extension?: string | null;
	filename?: string | null;
	files?: Array<CloudsmithPackageFile> | null;
	format?: string | null;
	format_url?: string | null;
	/** Amount of storage that will be freed if this package is deleted */
	freeable_storage?: number | null;
	fully_qualified_name?: string | null;
	/** Unique and permanent identifier for the package. */
	identifier_perm?: string | null;
	/** Return a map of identifier field names and their values. */
	identifiers?: { [key: string]: string | null } | null;
	indexed?: boolean | null;
	is_cancellable?: boolean | null;
	is_copyable?: boolean | null;
	is_deleteable?: boolean | null;
	is_downloadable?: boolean | null;
	is_hidden?: boolean | null;
	is_moveable?: boolean | null;
	is_quarantinable?: boolean | null;
	is_quarantined?: boolean | null;
	is_resyncable?: boolean | null;
	/** Deprecated. Whether the package can be scanned for vulnerabilities. */
	is_security_scannable?: boolean | null;
	is_sync_awaiting?: boolean | null;
	is_sync_completed?: boolean | null;
	is_sync_failed?: boolean | null;
	is_sync_in_flight?: boolean | null;
	is_sync_in_progress?: boolean | null;
	/** The license of this package. */
	license?: string | null;
	/** The name of this package. */
	name?: string | null;
	namespace?: string | null;
	namespace_url?: string | null;
	num_files?: number | null;
	origin_repository?: string | null;
	origin_repository_url?: string | null;
	/** Whether the package's SPDX license is OSI-approved. */
	osi_approved?: boolean | null;
	/** The type of package contents. */
	package_type?: number | null;
	/** Whether or not the package has violated any policy. */
	policy_violated?: boolean | null;
	/** The raw license string. */
	raw_license?: string | null;
	/** The release of the package version (if any). */
	release?: string | null;
	/** The release notes for this package (if any). */
	release_notes?: string | null;
	repository?: string | null;
	repository_url?: string | null;
	/** Deprecated. The datetime the security scanning was completed. */
	security_scan_completed_at?: string | null;
	/** Deprecated. The datetime the security scanning was started. */
	security_scan_started_at?: string | null;
	/** Deprecated. The status of security scanning for the package. */
	security_scan_status?: string | null;
	/** Deprecated. The datetime the security scanning status was updated. */
	security_scan_status_updated_at?: string | null;
	self_html_url?: string | null;
	self_url?: string | null;
	self_webapp_url?: string | null;
	signature_url?: string | null;
	/** The calculated size of the package. */
	size?: number | null;
	/** The public unique identifier for the package. */
	slug?: string | null;
	slug_perm?: string | null;
	/** The SPDX license identifier for this package. */
	spdx_license?: string | null;
	/** The synchronisation (in progress) stage of the package. */
	stage?: number | null;
	stage_str?: string | null;
	/** The datetime the package stage was updated at. */
	stage_updated_at?: string | null;
	/** The synchronisation status of the package. */
	status?: number | null;
	/** A textual description for the synchronous status reason (if any */
	status_reason?: string | null;
	status_str?: string | null;
	/** The datetime the package status was updated at. */
	status_updated_at?: string | null;
	status_url?: string | null;
	/** Absolute store path for the package, including store hash and name. */
	store_path?: string | null;
	subtype?: string | null;
	/** A one-liner synopsis of this package. */
	summary?: string | null;
	/** The datetime the package sync was finished at. */
	sync_finished_at?: string | null;
	/** Synchronisation progress (from 0-100) */
	sync_progress?: number | null;
	tags_automatic?: CloudsmithTags | null;
	tags_immutable?: CloudsmithTags | null;
	/** All static tags on the package, grouped by context. Static tags are derived from the package's properties at request time and carry a 'context' (rather than a tag type). Includes format-specific badges and the package's architecture, subtype, and extension. */
	tags_static?: { [key: string]: Array<string> } | null;
	type_display?: string | null;
	/** The date this package was uploaded. */
	uploaded_at?: string | null;
	uploader?: string | null;
	uploader_url?: string | null;
	/** The raw version for this package. */
	version?: string | null;
	version_orig?: string | null;
	/** Deprecated. The URL of the package's vulnerability scan results. */
	vulnerability_scan_results_url?: string | null;
};

export type CloudsmithRecycleBinPackage = {
	/** The name of the user who deleted the package. */
	action_by?: string | null;
	downloads?: number | null;
	filename?: string | null;
	format?: string | null;
	/** The fully qualified name of the package. */
	fully_qualified_name?: string | null;
	identifiers?: { [key: string]: string | null } | null;
	/** Information about the retention rule that triggered deletion (if any). */
	invoked_retention_rule?: { [key: string]: string | null } | null;
	is_deleteable?: boolean | null;
	/** Whether the package has been detected as containing malware. Null when the package has not been scanned, or its format can't be. Requires Ultra plan. */
	is_malware_detected?: boolean | null;
	is_quarantined?: boolean | null;
	is_restorable?: boolean | null;
	/** The name of this package. */
	name?: string | null;
	/** Whether or not the package has violated any policy. */
	policy_violated?: boolean | null;
	repository?: string | null;
	/** Deprecated. The datetime the security scanning was completed. */
	security_scan_completed_at?: string | null;
	/** Deprecated. The status of security scanning for the package. */
	security_scan_status?: string | null;
	/** The calculated size of the package. */
	size?: number | null;
	slug_perm?: string | null;
	/** The synchronisation status of the package. */
	status?: number | null;
	/** The datetime the package status was updated at. */
	status_updated_at?: string | null;
	tags?: CloudsmithTags | null;
	type_display?: string | null;
	/** The date this package was uploaded. */
	uploaded_at?: string | null;
	uploader?: string | null;
	/** The raw version for this package. */
	version?: string | null;
	vulnerability_counts?: CloudsmithWebOSVSeverityCounts | null;
};

export type CloudsmithRemovePackageTagsPolicyAction = {
	/** The order in which this action occurs relative to other actions for the same policy. */
	precedence?: number | null;
	/** The Action identifier. */
	slug_perm?: string | null;
	/** The date and time the policy was created. */
	created_at?: string | null;
	/** The date and time the policy was updated. */
	updated_at?: string | null;
	effect?: string | null;
	tags?: Array<string> | null;
};

export type CloudsmithRemovePackageTagsPolicyActionTyped = {
	action_type?: string | null;
} & CloudsmithRemovePackageTagsPolicyAction;

export type CloudsmithRepository = {
	/** Number of active connections for the repository */
	active_connection_count?: number | null;
	/** Broadcasting status of a repository. */
	broadcast_state?: string | null;
	/** Base URL from which packages and other artifacts are downloaded. */
	cdn_url?: string | null;
	/** The repository content kind determines whether this repository contains packages, or provides a distribution of packages from other repositories. You can only select the content kind at repository creation time. */
	content_kind?: string | null;
	/** If checked, missing credentials for this repository where basic authentication is required shall present an enriched value in the 'WWW-Authenticate' header containing the namespace and repository. This can be useful for tooling such as SBT where the authentication realm is used to distinguish… */
	contextual_auth_realm?: boolean | null;
	/** If checked, users can copy any of their own packages that they have uploaded, assuming that they still have write privilege for the repository. This takes precedence over privileges configured in the 'Access Controls' section of the repository, and any inherited from the org. */
	copy_own?: boolean | null;
	/** This defines the minimum level of privilege required for a user to copy packages. Unless the package was uploaded by that user, in which the permission may be overridden by the user-specific copy setting. */
	copy_packages?: string | null;
	/** When enabled, all pushed (or pulled from upstream) OCI packages and artifacts will be signed using cosign with the repository's ECDSA key. This generates a distinct cosign signature artifact per artifact. */
	cosign_signing_enabled?: boolean | null;
	created_at?: string | null;
	/** This defines the default level of privilege that all of your organization members have for this repository. This does not include collaborators, but applies to any member of the org regardless of their own membership role (i.e. it applies to owners, managers and members). Be careful if setting… */
	default_privilege?: string | null;
	/** If checked, users can delete any of their own packages that they have uploaded, assuming that they still have write privilege for the repository. This takes precedence over privileges configured in the 'Access Controls' section of the repository, and any inherited from the org. */
	delete_own?: boolean | null;
	/** This defines the minimum level of privilege required for a user to delete packages. Unless the package was uploaded by that user, in which the permission may be overridden by the user-specific delete setting. */
	delete_packages?: string | null;
	/** The datetime the repository was manually deleted at. */
	deleted_at?: string | null;
	/** A description of the repository's purpose/contents. */
	description?: string | null;
	/** The repositories distributed through this repo. Adding repos here is only valid if the content_kind is DISTRIBUTION. */
	distributes?: Array<string> | null;
	/** If checked, refresh tokens will be issued in addition to access tokens for Docker authentication. This allows unlimited extension of the lifetime of access tokens. */
	docker_refresh_tokens_enabled?: boolean | null;
	ecdsa_keys?: Array<CloudsmithRepositoryEcdsaKey> | null;
	/** If checked, downloads will explicitly require acceptance of an EULA. */
	enforce_eula?: boolean | null;
	/** If checked, HTML indexes will be generated that list all available generic packages in the repository. */
	generic_package_index_enabled?: boolean | null;
	gpg_keys?: Array<CloudsmithRepositoryGpgKey> | null;
	/** If checked, files contained in packages will be indexed, which increase the synchronisation time required for packages. Note that it is recommended you keep this enabled unless the synchronisation time is significantly impacted. */
	index_files?: boolean | null;
	is_open_source?: boolean | null;
	is_private?: boolean | null;
	is_public?: boolean | null;
	/** If checked, this repository will be hidden from the list of public broadcasts for the workspace. */
	is_public_hidden?: boolean | null;
	/** This defines the minimum level of privilege required for a user to manage entitlement tokens with private repositories. Management is the ability to create, alter, enable, disable or delete all tokens without a repository. */
	manage_entitlements_privilege?: string | null;
	/** If checked, users can move any of their own packages that they have uploaded, assuming that they still have write privilege for the repository. This takes precedence over privileges configured in the 'Access Controls' section of the repository, and any inherited from the org. */
	move_own?: boolean | null;
	/** This defines the minimum level of privilege required for a user to move packages. Unless the package was uploaded by that user, in which the permission may be overridden by the user-specific move setting. */
	move_packages?: string | null;
	/** A descriptive name for the repository. */
	name?: string | null;
	/** Namespace to which this repository belongs. */
	namespace?: string | null;
	/** API endpoint where data about this namespace can be retrieved. */
	namespace_url?: string | null;
	/** If checked, npm packages cached from an upstream are served with Cloudsmith's own publish time and signature instead of the upstream's. Otherwise the upstream's are served, and left out when the upstream didn't provide them. */
	npm_serve_cloudsmith_publish_data?: boolean | null;
	/** If checked, npm distribution tags from configured upstreams will take precedence over matching local tags. When both upstream and local repositories have the same tag name (e.g., 'latest'), the upstream tag will be used instead of the local one, even if the local repository has a semantically… */
	npm_upstream_tags_take_precedence?: boolean | null;
	/** When enabled, all pushed (or pulled from upstream) nuget packages and artifacts will be signed using the repository's X.509 RSA certificate. Additionally, the nuget RepositorySignature index will list all of the repository's signing certificates including the ones from configured upstreams. */
	nuget_native_signing_enabled?: boolean | null;
	/** The number of downloads for packages in the repository. */
	num_downloads?: number | null;
	/** Number of packages with policy violations in a repository. */
	num_policy_violated_packages?: number | null;
	/** Number of quarantined packages in a repository. */
	num_quarantined_packages?: number | null;
	/** The SPDX identifier of the open source license. */
	open_source_license?: string | null;
	/** The URL to the Open-Source project, used for validating that the project meets the requirements for Open-Source. */
	open_source_project_url?: string | null;
	/** The number of packages in the repository. */
	package_count?: number | null;
	/** The number of packages in the repository excluding subcomponents. */
	package_count_excl_subcomponents?: number | null;
	/** The number of groups in the repository. */
	package_group_count?: number | null;
	/** If checked, Npm packages that are not in the repository when requested by clients will automatically be proxied from the public npmjs.org registry. If there is at least one version for a package, others will not be proxied. */
	proxy_npmjs?: boolean | null;
	/** If checked, Python packages that are not in the repository when requested by clients will automatically be proxied from the public pypi.python.org registry. If there is at least one version for a package, others will not be proxied. */
	proxy_pypi?: boolean | null;
	/** If checked, HTML and JSON indexes will be generated that list all available raw packages in the repository. */
	raw_package_index_enabled?: boolean | null;
	/** If checked, the HTML and JSON indexes will display raw package GPG signatures alongside the index packages. */
	raw_package_index_signatures_enabled?: boolean | null;
	/** This defines the minimum level of privilege required for a user to republish packages. Unless the package was uploaded by that user, in which the permission may be overridden by the user-specific republish setting. Please note that the user still requires the privilege to delete packages that… */
	replace_packages?: string | null;
	/** If checked, uploaded packages will overwrite/replace any others with the same attributes (e.g. same version) by default. This only applies if the user has the required privilege for the republishing AND has the required privilege to delete existing packages that they don't own. */
	replace_packages_by_default?: boolean | null;
	/** The repository type changes how it is accessed and billed. Private repositories are visible only to you or authorized delegates. Open-Source repositories are always visible to everyone and are restricted by licensing, but are free to use and come with generous bandwidth/storage. You can only… */
	repository_type?: number | null;
	/** The repository type changes how it is accessed and billed. Private repositories are visible only to you or authorized delegates. Public repositories are visible to all Cloudsmith users. */
	repository_type_str?: string | null;
	/** If checked, users can resync any of their own packages that they have uploaded, assuming that they still have write privilege for the repository. This takes precedence over privileges configured in the 'Access Controls' section of the repository, and any inherited from the org. */
	resync_own?: boolean | null;
	/** This defines the minimum level of privilege required for a user to resync packages. Unless the package was uploaded by that user, in which the permission may be overridden by the user-specific resync setting. */
	resync_packages?: string | null;
	/** If checked, users can scan any of their own packages that they have uploaded, assuming that they still have write privilege for the repository. This takes precedence over privileges configured in the 'Access Controls' section of the repository, and any inherited from the org. */
	scan_own?: boolean | null;
	/** This defines the minimum level of privilege required for a user to scan packages. Unless the package was uploaded by that user, in which the permission may be overridden by the user-specific scan setting. */
	scan_packages?: string | null;
	/** Website URL for this repository. */
	self_html_url?: string | null;
	/** API endpoint where data about this repository can be retrieved. */
	self_url?: string | null;
	/** Webapp URL for this repository. */
	self_webapp_url?: string | null;
	/** If checked, the Set Me Up help for all formats will always be shown, even if you don't have packages of that type uploaded. Otherwise, help will only be shown for packages that are in the repository. For example, if you have uploaded only NuGet packages, then the Set Me Up help for NuGet… */
	show_setup_all?: boolean | null;
	/** The calculated size of the repository. */
	size?: number | null;
	/** The calculated size of the repository (human readable). */
	size_str?: string | null;
	/** How skills from GitHub upstreams are versioned. SEMANTIC_VERSION_WITH_COMMIT_SHA_FALLBACK offers a skill by the semantic version its SKILL.md declares, else by its git commit SHA. STRICT_SEMANTIC_VERSION only offers skills that declare a semantic version. Indexing doesn't depend on this setting,… */
	skills_versioning?: string | null;
	/** The slug identifies the repository in URIs. */
	slug?: string | null;
	/** The slug_perm immutably identifies the repository. It will never change once a repository has been created. */
	slug_perm?: string | null;
	/** The Cloudsmith region in which package files are stored. */
	storage_region?: string | null;
	/** If checked, npm packages will be validated strictly to ensure the package matches specifcation. You can turn this on if you want to guarantee that the packages will work with npm-cli and other tools correctly. */
	strict_npm_validation?: boolean | null;
	/** If checked, packages pushed with a pre-release component on that version will be marked with the 'latest' tag. Note that if unchecked, a repository containing ONLY pre-release versions, will have no version marked latest which may cause incompatibility with native tools */
	tag_pre_releases_as_latest?: boolean | null;
	/** If checked, a 'Label' field will be present in Debian-based repositories. It will contain a string that identifies the entitlement token used to authenticate the repository, in the form of 'source=t-<identifier>'; or 'source=none' if no token was used. You can use this to help with pinning. */
	use_debian_labels?: boolean | null;
	/** If checked, dependencies of uploaded Cargo crates which do not set an explicit value for "registry" will be assumed to be available from crates.io. If unchecked, dependencies with unspecified "registry" values will be assumed to be available in the registry being uploaded to. Uncheck this if you… */
	use_default_cargo_upstream?: boolean | null;
	/** This defines the minimum level of privilege required for a user to see/use entitlement tokens with private repositories. If a user does not have the permission, they will only be able to download packages using other credentials, such as email/password via basic authentication. Use this if you… */
	use_entitlements_privilege?: string | null;
	/** If checked, noarch packages (if supported) are enabled in installations/configurations. A noarch package is one that is not tied to specific system architecture (like i686). */
	use_noarch_packages?: boolean | null;
	/** If checked, source packages (if supported) are enabled in installations/configurations. A source package is one that contains source code rather than built binaries. */
	use_source_packages?: boolean | null;
	/** If checked, vulnerability scanning will be enabled for all supported packages within this repository. */
	use_vulnerability_scanning?: boolean | null;
	/** If checked, users can use and manage their own user-specific entitlement token for the repository (if private). Otherwise, user-specific entitlements are disabled for all users. */
	user_entitlements_enabled?: boolean | null;
	/** This defines the minimum level of privilege required for a user to view repository statistics, to include entitlement-based usage, if applicable. If a user does not have the permission, they won't be able to view any statistics, either via the UI, API or CLI. */
	view_statistics?: string | null;
};

export type CloudsmithRepositoryAuditLog = {
	actor?: string | null;
	actor_ip_address?: string | null;
	actor_kind?: string | null;
	actor_location?: CloudsmithGeoIpLocation | null;
	actor_slug_perm?: string | null;
	actor_url?: string | null;
	context?: string | null;
	event?: string | null;
	event_at?: string | null;
	object?: string | null;
	object_kind?: string | null;
	object_slug_perm?: string | null;
	uuid?: string | null;
};

export type CloudsmithRepositoryCreate = {
	/** Number of active connections for the repository */
	active_connection_count?: number | null;
	/** Broadcasting status of a repository. */
	broadcast_state?: string | null;
	/** Base URL from which packages and other artifacts are downloaded. */
	cdn_url?: string | null;
	/** The repository content kind determines whether this repository contains packages, or provides a distribution of packages from other repositories. You can only select the content kind at repository creation time. */
	content_kind?: string | null;
	/** If checked, missing credentials for this repository where basic authentication is required shall present an enriched value in the 'WWW-Authenticate' header containing the namespace and repository. This can be useful for tooling such as SBT where the authentication realm is used to distinguish… */
	contextual_auth_realm?: boolean | null;
	/** If checked, users can copy any of their own packages that they have uploaded, assuming that they still have write privilege for the repository. This takes precedence over privileges configured in the 'Access Controls' section of the repository, and any inherited from the org. */
	copy_own?: boolean | null;
	/** This defines the minimum level of privilege required for a user to copy packages. Unless the package was uploaded by that user, in which the permission may be overridden by the user-specific copy setting. */
	copy_packages?: string | null;
	/** When enabled, all pushed (or pulled from upstream) OCI packages and artifacts will be signed using cosign with the repository's ECDSA key. This generates a distinct cosign signature artifact per artifact. */
	cosign_signing_enabled?: boolean | null;
	created_at?: string | null;
	/** This defines the default level of privilege that all of your organization members have for this repository. This does not include collaborators, but applies to any member of the org regardless of their own membership role (i.e. it applies to owners, managers and members). Be careful if setting… */
	default_privilege?: string | null;
	/** If checked, users can delete any of their own packages that they have uploaded, assuming that they still have write privilege for the repository. This takes precedence over privileges configured in the 'Access Controls' section of the repository, and any inherited from the org. */
	delete_own?: boolean | null;
	/** This defines the minimum level of privilege required for a user to delete packages. Unless the package was uploaded by that user, in which the permission may be overridden by the user-specific delete setting. */
	delete_packages?: string | null;
	/** The datetime the repository was manually deleted at. */
	deleted_at?: string | null;
	/** A description of the repository's purpose/contents. */
	description?: string | null;
	/** The repositories distributed through this repo. Adding repos here is only valid if the content_kind is DISTRIBUTION. */
	distributes?: Array<string> | null;
	/** If checked, refresh tokens will be issued in addition to access tokens for Docker authentication. This allows unlimited extension of the lifetime of access tokens. */
	docker_refresh_tokens_enabled?: boolean | null;
	ecdsa_keys?: Array<CloudsmithRepositoryEcdsaKey> | null;
	/** If checked, downloads will explicitly require acceptance of an EULA. */
	enforce_eula?: boolean | null;
	/** If checked, HTML indexes will be generated that list all available generic packages in the repository. */
	generic_package_index_enabled?: boolean | null;
	gpg_keys?: Array<CloudsmithRepositoryGpgKey> | null;
	/** If checked, files contained in packages will be indexed, which increase the synchronisation time required for packages. Note that it is recommended you keep this enabled unless the synchronisation time is significantly impacted. */
	index_files?: boolean | null;
	is_open_source?: boolean | null;
	is_private?: boolean | null;
	is_public?: boolean | null;
	/** If checked, this repository will be hidden from the list of public broadcasts for the workspace. */
	is_public_hidden?: boolean | null;
	/** This defines the minimum level of privilege required for a user to manage entitlement tokens with private repositories. Management is the ability to create, alter, enable, disable or delete all tokens without a repository. */
	manage_entitlements_privilege?: string | null;
	/** If checked, users can move any of their own packages that they have uploaded, assuming that they still have write privilege for the repository. This takes precedence over privileges configured in the 'Access Controls' section of the repository, and any inherited from the org. */
	move_own?: boolean | null;
	/** This defines the minimum level of privilege required for a user to move packages. Unless the package was uploaded by that user, in which the permission may be overridden by the user-specific move setting. */
	move_packages?: string | null;
	/** A descriptive name for the repository. */
	name?: string | null;
	/** Namespace to which this repository belongs. */
	namespace?: string | null;
	/** API endpoint where data about this namespace can be retrieved. */
	namespace_url?: string | null;
	/** If checked, npm packages cached from an upstream are served with Cloudsmith's own publish time and signature instead of the upstream's. Otherwise the upstream's are served, and left out when the upstream didn't provide them. */
	npm_serve_cloudsmith_publish_data?: boolean | null;
	/** If checked, npm distribution tags from configured upstreams will take precedence over matching local tags. When both upstream and local repositories have the same tag name (e.g., 'latest'), the upstream tag will be used instead of the local one, even if the local repository has a semantically… */
	npm_upstream_tags_take_precedence?: boolean | null;
	/** When enabled, all pushed (or pulled from upstream) nuget packages and artifacts will be signed using the repository's X.509 RSA certificate. Additionally, the nuget RepositorySignature index will list all of the repository's signing certificates including the ones from configured upstreams. */
	nuget_native_signing_enabled?: boolean | null;
	/** The number of downloads for packages in the repository. */
	num_downloads?: number | null;
	/** Number of packages with policy violations in a repository. */
	num_policy_violated_packages?: number | null;
	/** Number of quarantined packages in a repository. */
	num_quarantined_packages?: number | null;
	/** The SPDX identifier of the open source license. */
	open_source_license?: string | null;
	/** The URL to the Open-Source project, used for validating that the project meets the requirements for Open-Source. */
	open_source_project_url?: string | null;
	/** The number of packages in the repository. */
	package_count?: number | null;
	/** The number of packages in the repository excluding subcomponents. */
	package_count_excl_subcomponents?: number | null;
	/** The number of groups in the repository. */
	package_group_count?: number | null;
	/** If checked, Npm packages that are not in the repository when requested by clients will automatically be proxied from the public npmjs.org registry. If there is at least one version for a package, others will not be proxied. */
	proxy_npmjs?: boolean | null;
	/** If checked, Python packages that are not in the repository when requested by clients will automatically be proxied from the public pypi.python.org registry. If there is at least one version for a package, others will not be proxied. */
	proxy_pypi?: boolean | null;
	/** If checked, HTML and JSON indexes will be generated that list all available raw packages in the repository. */
	raw_package_index_enabled?: boolean | null;
	/** If checked, the HTML and JSON indexes will display raw package GPG signatures alongside the index packages. */
	raw_package_index_signatures_enabled?: boolean | null;
	/** This defines the minimum level of privilege required for a user to republish packages. Unless the package was uploaded by that user, in which the permission may be overridden by the user-specific republish setting. Please note that the user still requires the privilege to delete packages that… */
	replace_packages?: string | null;
	/** If checked, uploaded packages will overwrite/replace any others with the same attributes (e.g. same version) by default. This only applies if the user has the required privilege for the republishing AND has the required privilege to delete existing packages that they don't own. */
	replace_packages_by_default?: boolean | null;
	/** The repository type changes how it is accessed and billed. Private repositories are visible only to you or authorized delegates. Open-Source repositories are always visible to everyone and are restricted by licensing, but are free to use and come with generous bandwidth/storage. You can only… */
	repository_type?: number | null;
	/** The repository type changes how it is accessed and billed. Private repositories are visible only to you or authorized delegates. Public repositories are visible to all Cloudsmith users. */
	repository_type_str?: string | null;
	/** If checked, users can resync any of their own packages that they have uploaded, assuming that they still have write privilege for the repository. This takes precedence over privileges configured in the 'Access Controls' section of the repository, and any inherited from the org. */
	resync_own?: boolean | null;
	/** This defines the minimum level of privilege required for a user to resync packages. Unless the package was uploaded by that user, in which the permission may be overridden by the user-specific resync setting. */
	resync_packages?: string | null;
	/** If checked, users can scan any of their own packages that they have uploaded, assuming that they still have write privilege for the repository. This takes precedence over privileges configured in the 'Access Controls' section of the repository, and any inherited from the org. */
	scan_own?: boolean | null;
	/** This defines the minimum level of privilege required for a user to scan packages. Unless the package was uploaded by that user, in which the permission may be overridden by the user-specific scan setting. */
	scan_packages?: string | null;
	/** Website URL for this repository. */
	self_html_url?: string | null;
	/** API endpoint where data about this repository can be retrieved. */
	self_url?: string | null;
	/** Webapp URL for this repository. */
	self_webapp_url?: string | null;
	/** If checked, the Set Me Up help for all formats will always be shown, even if you don't have packages of that type uploaded. Otherwise, help will only be shown for packages that are in the repository. For example, if you have uploaded only NuGet packages, then the Set Me Up help for NuGet… */
	show_setup_all?: boolean | null;
	/** The calculated size of the repository. */
	size?: number | null;
	/** The calculated size of the repository (human readable). */
	size_str?: string | null;
	/** How skills from GitHub upstreams are versioned. SEMANTIC_VERSION_WITH_COMMIT_SHA_FALLBACK offers a skill by the semantic version its SKILL.md declares, else by its git commit SHA. STRICT_SEMANTIC_VERSION only offers skills that declare a semantic version. Indexing doesn't depend on this setting,… */
	skills_versioning?: string | null;
	/** The slug identifies the repository in URIs. */
	slug?: string | null;
	/** The slug_perm immutably identifies the repository. It will never change once a repository has been created. */
	slug_perm?: string | null;
	/** The Cloudsmith region in which package files are stored. */
	storage_region?: string | null;
	/** If checked, npm packages will be validated strictly to ensure the package matches specifcation. You can turn this on if you want to guarantee that the packages will work with npm-cli and other tools correctly. */
	strict_npm_validation?: boolean | null;
	/** If checked, packages pushed with a pre-release component on that version will be marked with the 'latest' tag. Note that if unchecked, a repository containing ONLY pre-release versions, will have no version marked latest which may cause incompatibility with native tools */
	tag_pre_releases_as_latest?: boolean | null;
	/** If checked, a 'Label' field will be present in Debian-based repositories. It will contain a string that identifies the entitlement token used to authenticate the repository, in the form of 'source=t-<identifier>'; or 'source=none' if no token was used. You can use this to help with pinning. */
	use_debian_labels?: boolean | null;
	/** If checked, dependencies of uploaded Cargo crates which do not set an explicit value for "registry" will be assumed to be available from crates.io. If unchecked, dependencies with unspecified "registry" values will be assumed to be available in the registry being uploaded to. Uncheck this if you… */
	use_default_cargo_upstream?: boolean | null;
	/** This defines the minimum level of privilege required for a user to see/use entitlement tokens with private repositories. If a user does not have the permission, they will only be able to download packages using other credentials, such as email/password via basic authentication. Use this if you… */
	use_entitlements_privilege?: string | null;
	/** If checked, noarch packages (if supported) are enabled in installations/configurations. A noarch package is one that is not tied to specific system architecture (like i686). */
	use_noarch_packages?: boolean | null;
	/** If checked, source packages (if supported) are enabled in installations/configurations. A source package is one that contains source code rather than built binaries. */
	use_source_packages?: boolean | null;
	/** If checked, vulnerability scanning will be enabled for all supported packages within this repository. */
	use_vulnerability_scanning?: boolean | null;
	/** If checked, users can use and manage their own user-specific entitlement token for the repository (if private). Otherwise, user-specific entitlements are disabled for all users. */
	user_entitlements_enabled?: boolean | null;
	/** This defines the minimum level of privilege required for a user to view repository statistics, to include entitlement-based usage, if applicable. If a user does not have the permission, they won't be able to view any statistics, either via the UI, API or CLI. */
	view_statistics?: string | null;
};

export type CloudsmithRepositoryEcdsaKey = {
	/** If selected this is the active key for this repository. */
	active?: boolean | null;
	created_at?: string | null;
	/** If selected this is the default key for this repository. */
	default?: boolean | null;
	/** The long identifier used by ECDSA for this key. */
	fingerprint?: string | null;
	fingerprint_short?: string | null;
	/** The public key given to repository users. */
	public_key?: string | null;
	/** The SSH fingerprint used by ECDSA for this key. */
	ssh_fingerprint?: string | null;
};

export type CloudsmithRepositoryEd25519Key = {
	/** If selected this is the active key for this repository. */
	active?: boolean | null;
	created_at?: string | null;
	/** If selected this is the default key for this repository. */
	default?: boolean | null;
	/** Uppercase hex-encoded SHA-256 fingerprint of the public key. */
	fingerprint?: string | null;
	fingerprint_short?: string | null;
	/** The public key given to repository users. */
	public_key?: string | null;
	/** The public key in `<name>:<base64>` wire format, ready to paste into Nix `trusted-public-keys`. */
	public_key_wire?: string | null;
};

export type CloudsmithRepositoryGeoIpCidr = {
	/** The allowed CIDRs for this repository */
	allow?: Array<string> | null;
	/** The denied CIDRs for this repository */
	deny?: Array<string> | null;
};

export type CloudsmithRepositoryGeoIpCountryCode = {
	/** The allowed country codes for this repository */
	allow?: Array<string> | null;
	/** The denied country codes for this repository */
	deny?: Array<string> | null;
};

export type CloudsmithRepositoryGeoIpRules = {
	cidr?: CloudsmithRepositoryGeoIpCidr | null;
	country_code?: CloudsmithRepositoryGeoIpCountryCode | null;
};

export type CloudsmithRepositoryGeoIpStatus = {
	/** If checked, any access to the website or downloads for this repository is allowed/denied according to the configured Geo/IP restriction rules. */
	geoip_enabled?: boolean | null;
};

export type CloudsmithRepositoryGeoIpTestAddressResponse = {
	/** The IP address test results ordered by allowed */
	addresses?: Array<CloudsmithRepositoryGeoIpTestAddressResponseDict> | null;
};

export type CloudsmithRepositoryGeoIpTestAddressResponseDict = {
	/** The result of the IP test */
	allowed?: boolean | null;
	/** The country code of the tested IP address */
	country_code?: string | null;
	/** The IP address that was tested */
	ip_address?: string | null;
	/** The reason for the result */
	reason?: string | null;
};

export type CloudsmithRepositoryGpgKey = {
	/** If selected this is the active key for this repository. */
	active?: boolean | null;
	comment?: string | null;
	created_at?: string | null;
	/** If selected this is the default key for this repository. */
	default?: boolean | null;
	/** The long identifier used by GPG for this key. */
	fingerprint?: string | null;
	fingerprint_short?: string | null;
	/** The public key given to repository users. */
	public_key?: string | null;
};

export type CloudsmithRepositoryPrivilegeDict = {
	/** The level of privilege that the user or team should be granted to the specified repository. */
	privilege?: string | null;
	/** The service identifier (slug). */
	service?: string | null;
	/** The team identifier (slug). */
	team?: string | null;
	/** The user identifier (slug). */
	user?: string | null;
};

export type CloudsmithRepositoryPrivilegeInput = {
	/** List of objects with explicit privileges to the repository. */
	privileges?: Array<CloudsmithRepositoryPrivilegeDict> | null;
};

export type CloudsmithRepositoryRetentionRules = {
	/** The maximum X number of packages to retain. */
	retention_count_limit?: number | null;
	/** The X number of days of packages to retain. */
	retention_days_limit?: number | null;
	/** If checked, the retention lifecycle rules will be activated for the repository. Any packages that don't match will be deleted automatically, and the rest are retained. */
	retention_enabled?: boolean | null;
	/** If checked, retention will apply to packages by package formats rather than across all package formats.For example, when retaining by a limit of 1 and you upload PythonPkg 1.0 and RubyPkg 1.0, no packages are deleted because they are different formats. */
	retention_group_by_format?: boolean | null;
	/** If checked, retention will apply to groups of packages by name rather than all packages.<br>For example, when retaining by a limit of 1 and you upload PkgA 1.0, PkgB 1.0 and PkgB 1.1; only PkgB 1.0 is deleted because there are two (2) PkgBs and one (1) PkgA. */
	retention_group_by_name?: boolean | null;
	/** If checked, retention will apply to packages by package type (e.g. by binary, by source, etc.), rather than across all package types for one or more formats. <br>For example, when retaining by a limit of 1 and you upload DebPackage 1.0 and DebSourcePackage 1.0, no packages are deleted because… */
	retention_group_by_package_type?: boolean | null;
	/** A package search expression which, if provided, filters the packages to be deleted.<br>For example, a search expression of `name:foo` will result in only packages called 'foo' being deleted, or a search expression of `tag:~latest` will prevent any packages tagged 'latest' from being… */
	retention_package_query_string?: string | null;
	/** The maximum X total size (in bytes) of packages to retain. */
	retention_size_limit?: number | null;
};

export type CloudsmithRepositoryRsaKey = {
	/** If selected this is the active key for this repository. */
	active?: boolean | null;
	created_at?: string | null;
	/** If selected this is the default key for this repository. */
	default?: boolean | null;
	/** The long identifier used by RSA for this key. */
	fingerprint?: string | null;
	fingerprint_short?: string | null;
	/** The public key given to repository users. */
	public_key?: string | null;
	/** The SSH fingerprint used by RSA for this key. */
	ssh_fingerprint?: string | null;
};

export type CloudsmithRepositoryToken = {
	/** If enabled, this token can be used for private broadcasts */
	access_private_broadcasts?: boolean | null;
	clients?: number | null;
	/** The datetime the token was updated at. */
	created_at?: string | null;
	created_by?: string | null;
	created_by_url?: string | null;
	/** If selected this is the default token for this repository. */
	default?: boolean | null;
	disable_url?: string | null;
	downloads?: number | null;
	enable_url?: string | null;
	eula_accepted?: CloudsmithEula | null;
	/** The datetime the EULA was accepted at. */
	eula_accepted_at?: string | null;
	eula_accepted_from?: string | null;
	/** If checked, a EULA acceptance is required for this token. */
	eula_required?: boolean | null;
	has_limits?: boolean | null;
	/** Deprecated (23-05-15): Please use 'slug_perm' instead. Previously: A monotonically increasing number that identified an entitlement within a repository. */
	identifier?: number | null;
	/** If enabled, the token will allow downloads based on configured restrictions (if any). */
	is_active?: boolean | null;
	is_limited?: boolean | null;
	/** The maximum download bandwidth allowed for the token. Values are expressed as the selected unit of bandwidth. Please note that since downloads are calculated asynchronously (after the download happens), the limit may not be imposed immediately but at a later point. */
	limit_bandwidth?: number | null;
	limit_bandwidth_unit?: string | null;
	/** The starting date/time the token is allowed to be used from. */
	limit_date_range_from?: string | null;
	/** The ending date/time the token is allowed to be used until. */
	limit_date_range_to?: string | null;
	/** The maximum number of unique clients allowed for the token. Please note that since clients are calculated asynchronously (after the download happens), the limit may not be imposed immediately but at a later point. */
	limit_num_clients?: number | null;
	/** The maximum number of downloads allowed for the token. Please note that since downloads are calculated asynchronously (after the download happens), the limit may not be imposed immediately but at a later point. */
	limit_num_downloads?: number | null;
	/** The package-based search query to apply to restrict downloads to. This uses the same syntax as the standard search used for repositories, and also supports boolean logic operators such as OR/AND/NOT and parentheses for grouping. This will still allow access to non-package files, such as metadata. */
	limit_package_query?: string | null;
	/** THIS WILL SOON BE DEPRECATED, please use limit_package_query instead. The path-based search query to apply to restrict downloads to. This supports boolean logic operators such as OR/AND/NOT and parentheses for grouping. The path evaluated does not include the domain name, the namespace, the… */
	limit_path_query?: string | null;
	metadata?: Record<string, CloudsmithJsonValue> | null;
	name?: string | null;
	refresh_url?: string | null;
	reset_url?: string | null;
	/** The time at which the scheduled reset period has elapsed and the token limits were automatically reset to zero. */
	scheduled_reset_at?: string | null;
	scheduled_reset_period?: string | null;
	self_url?: string | null;
	slug_perm?: string | null;
	token?: string | null;
	/** The datetime the token was updated at. */
	updated_at?: string | null;
	updated_by?: string | null;
	updated_by_url?: string | null;
	usage?: string | null;
	user?: string | null;
	user_url?: string | null;
};

export type CloudsmithRepositoryTokenRefresh = {
	/** If enabled, this token can be used for private broadcasts */
	access_private_broadcasts?: boolean | null;
	clients?: number | null;
	/** The datetime the token was updated at. */
	created_at?: string | null;
	created_by?: string | null;
	created_by_url?: string | null;
	/** If selected this is the default token for this repository. */
	default?: boolean | null;
	disable_url?: string | null;
	downloads?: number | null;
	enable_url?: string | null;
	eula_accepted?: CloudsmithEula | null;
	/** The datetime the EULA was accepted at. */
	eula_accepted_at?: string | null;
	eula_accepted_from?: string | null;
	/** If checked, a EULA acceptance is required for this token. */
	eula_required?: boolean | null;
	has_limits?: boolean | null;
	/** Deprecated (23-05-15): Please use 'slug_perm' instead. Previously: A monotonically increasing number that identified an entitlement within a repository. */
	identifier?: number | null;
	/** If enabled, the token will allow downloads based on configured restrictions (if any). */
	is_active?: boolean | null;
	is_limited?: boolean | null;
	/** The maximum download bandwidth allowed for the token. Values are expressed as the selected unit of bandwidth. Please note that since downloads are calculated asynchronously (after the download happens), the limit may not be imposed immediately but at a later point. */
	limit_bandwidth?: number | null;
	limit_bandwidth_unit?: string | null;
	/** The starting date/time the token is allowed to be used from. */
	limit_date_range_from?: string | null;
	/** The ending date/time the token is allowed to be used until. */
	limit_date_range_to?: string | null;
	/** The maximum number of unique clients allowed for the token. Please note that since clients are calculated asynchronously (after the download happens), the limit may not be imposed immediately but at a later point. */
	limit_num_clients?: number | null;
	/** The maximum number of downloads allowed for the token. Please note that since downloads are calculated asynchronously (after the download happens), the limit may not be imposed immediately but at a later point. */
	limit_num_downloads?: number | null;
	/** The package-based search query to apply to restrict downloads to. This uses the same syntax as the standard search used for repositories, and also supports boolean logic operators such as OR/AND/NOT and parentheses for grouping. This will still allow access to non-package files, such as metadata. */
	limit_package_query?: string | null;
	/** THIS WILL SOON BE DEPRECATED, please use limit_package_query instead. The path-based search query to apply to restrict downloads to. This supports boolean logic operators such as OR/AND/NOT and parentheses for grouping. The path evaluated does not include the domain name, the namespace, the… */
	limit_path_query?: string | null;
	metadata?: Record<string, CloudsmithJsonValue> | null;
	name?: string | null;
	refresh_url?: string | null;
	reset_url?: string | null;
	/** The time at which the scheduled reset period has elapsed and the token limits were automatically reset to zero. */
	scheduled_reset_at?: string | null;
	scheduled_reset_period?: string | null;
	self_url?: string | null;
	slug_perm?: string | null;
	token?: string | null;
	/** The datetime the token was updated at. */
	updated_at?: string | null;
	updated_by?: string | null;
	updated_by_url?: string | null;
	usage?: string | null;
	user?: string | null;
	user_url?: string | null;
};

export type CloudsmithRepositoryTokenSync = {
	/** The entitlements that have been synchronised. */
	tokens?: Array<CloudsmithRepositoryToken> | null;
};

/** * `PUBLIC` - Public * `PRIVATE` - Private * `OPEN_SOURCE` - Open-Source */
export type CloudsmithRepositoryTypeEnum = string;

export type CloudsmithRepositoryWebhook = {
	created_at?: string | null;
	created_by?: string | null;
	created_by_url?: string | null;
	disable_reason?: number | null;
	disable_reason_str?: string | null;
	events?: Array<string> | null;
	/** Deprecated (23-05-15): Please use 'slug_perm' instead. Previously: A monotonically increasing number that identified a webhook request within a repository. */
	identifier?: number | null;
	/** If enabled, the webhook will trigger on subscribed events and send payloads to the configured target URL. */
	is_active?: boolean | null;
	is_last_response_bad?: boolean | null;
	last_response_status?: number | null;
	last_response_status_str?: string | null;
	num_sent?: number | null;
	/** The package-based search query for webhooks to fire. This uses the same syntax as the standard search used for repositories, and also supports boolean logic operators such as OR/AND/NOT and parentheses for grouping. If a package does not match, the webhook will not fire. */
	package_query?: string | null;
	/** The format of the payloads for webhook requests. Valid options are: (0) JSON, (1) JSON array, (2) form encoded JSON and (3) Handlebars template. */
	request_body_format?: number | null;
	request_body_format_str?: string | null;
	/** The format of the payloads for webhook requests. Valid options are: (0) Generic/user defined, (1) JSON and (2) XML. */
	request_body_template_format?: number | null;
	request_body_template_format_str?: string | null;
	/** The value that will be sent for the 'Content Type' header. */
	request_content_type?: string | null;
	/** The header to send the predefined secret in. This must be unique from existing headers or it won't be sent. You can use this as a form of authentication on the endpoint side. */
	secret_header?: string | null;
	self_url?: string | null;
	slug_perm?: string | null;
	/** The destination URL that webhook payloads will be POST'ed to. */
	target_url?: string | null;
	templates?: Array<CloudsmithWebhookTemplate> | null;
	updated_at?: string | null;
	updated_by?: string | null;
	updated_by_url?: string | null;
	/** If enabled, SSL certificates is verified when webhooks are sent. It's recommended to leave this enabled as not verifying the integrity of SSL certificates leaves you susceptible to Man-in-the-Middle (MITM) attacks. */
	verify_ssl?: boolean | null;
};

export type CloudsmithRepositoryX509EcdsaCertificate = {
	/** If selected this is the active key for this repository. */
	active?: boolean | null;
	/** The issued certificate. */
	certificate?: string | null;
	/** Base64 encoded CA certificate chain. */
	certificate_chain?: string | null;
	certificate_chain_fingerprint?: string | null;
	certificate_chain_fingerprint_short?: string | null;
	/** The SHA-256 long identifier used */
	certificate_fingerprint?: string | null;
	certificate_fingerprint_short?: string | null;
	created_at?: string | null;
	/** If selected this is the default key for this repository. */
	default?: boolean | null;
	issuing_status?: string | null;
};

export type CloudsmithRepositoryX509RsaCertificate = {
	/** If selected this is the active key for this repository. */
	active?: boolean | null;
	/** The issued certificate. */
	certificate?: string | null;
	/** Base64 encoded CA certificate chain. */
	certificate_chain?: string | null;
	certificate_chain_fingerprint?: string | null;
	certificate_chain_fingerprint_short?: string | null;
	/** The SHA-256 long identifier used */
	certificate_fingerprint?: string | null;
	certificate_fingerprint_short?: string | null;
	created_at?: string | null;
	/** If selected this is the default key for this repository. */
	default?: boolean | null;
	issuing_status?: string | null;
};

export type CloudsmithResourcesRateCheck = {
	/** Rate limit values per resource */
	resources?: { [key: string]: CloudsmithRateCheck } | null;
};

export type CloudsmithRpmPackageUpload = {
	architectures?: Array<CloudsmithArchitecture> | null;
	cdn_url?: string | null;
	checksum_md5?: string | null;
	checksum_sha1?: string | null;
	checksum_sha256?: string | null;
	checksum_sha512?: string | null;
	/** A checksum of all of the package's dependencies. */
	dependencies_checksum_md5?: string | null;
	dependencies_url?: string | null;
	/** A textual description of this package. */
	description?: string | null;
	display_name?: string | null;
	/** Where the package originated, for example: 'upstream' (proxied/cached from a configured upstream), 'connected_repository' (blended in from a connected target repository), or 'manual_upload' (uploaded directly to Cloudsmith). */
	display_source?: string | null;
	distro?: CloudsmithDistribution | null;
	distro_version?: CloudsmithDistributionVersion | null;
	downloads?: number | null;
	/** The epoch of the package version (if any). */
	epoch?: number | null;
	extension?: string | null;
	filename?: string | null;
	files?: Array<CloudsmithPackageFile> | null;
	format?: string | null;
	format_url?: string | null;
	/** Amount of storage that will be freed if this package is deleted */
	freeable_storage?: number | null;
	fully_qualified_name?: string | null;
	/** Unique and permanent identifier for the package. */
	identifier_perm?: string | null;
	/** Return a map of identifier field names and their values. */
	identifiers?: { [key: string]: string | null } | null;
	indexed?: boolean | null;
	is_cancellable?: boolean | null;
	is_copyable?: boolean | null;
	is_deleteable?: boolean | null;
	is_downloadable?: boolean | null;
	is_hidden?: boolean | null;
	is_moveable?: boolean | null;
	is_quarantinable?: boolean | null;
	is_quarantined?: boolean | null;
	is_resyncable?: boolean | null;
	/** Deprecated. Whether the package can be scanned for vulnerabilities. */
	is_security_scannable?: boolean | null;
	is_sync_awaiting?: boolean | null;
	is_sync_completed?: boolean | null;
	is_sync_failed?: boolean | null;
	is_sync_in_flight?: boolean | null;
	is_sync_in_progress?: boolean | null;
	/** The license of this package. */
	license?: string | null;
	/** The name of this package. */
	name?: string | null;
	namespace?: string | null;
	namespace_url?: string | null;
	num_files?: number | null;
	origin_repository?: string | null;
	origin_repository_url?: string | null;
	/** Whether the package's SPDX license is OSI-approved. */
	osi_approved?: boolean | null;
	/** The type of package contents. */
	package_type?: number | null;
	/** Whether or not the package has violated any policy. */
	policy_violated?: boolean | null;
	/** The raw license string. */
	raw_license?: string | null;
	/** The release of the package version (if any). */
	release?: string | null;
	/** The release notes for this package (if any). */
	release_notes?: string | null;
	repository?: string | null;
	repository_url?: string | null;
	/** Deprecated. The datetime the security scanning was completed. */
	security_scan_completed_at?: string | null;
	/** Deprecated. The datetime the security scanning was started. */
	security_scan_started_at?: string | null;
	/** Deprecated. The status of security scanning for the package. */
	security_scan_status?: string | null;
	/** Deprecated. The datetime the security scanning status was updated. */
	security_scan_status_updated_at?: string | null;
	self_html_url?: string | null;
	self_url?: string | null;
	self_webapp_url?: string | null;
	signature_url?: string | null;
	/** The calculated size of the package. */
	size?: number | null;
	/** The public unique identifier for the package. */
	slug?: string | null;
	slug_perm?: string | null;
	/** The SPDX license identifier for this package. */
	spdx_license?: string | null;
	/** The synchronisation (in progress) stage of the package. */
	stage?: number | null;
	stage_str?: string | null;
	/** The datetime the package stage was updated at. */
	stage_updated_at?: string | null;
	/** The synchronisation status of the package. */
	status?: number | null;
	/** A textual description for the synchronous status reason (if any */
	status_reason?: string | null;
	status_str?: string | null;
	/** The datetime the package status was updated at. */
	status_updated_at?: string | null;
	status_url?: string | null;
	/** Absolute store path for the package, including store hash and name. */
	store_path?: string | null;
	subtype?: string | null;
	/** A one-liner synopsis of this package. */
	summary?: string | null;
	/** The datetime the package sync was finished at. */
	sync_finished_at?: string | null;
	/** Synchronisation progress (from 0-100) */
	sync_progress?: number | null;
	tags_automatic?: CloudsmithTags | null;
	tags_immutable?: CloudsmithTags | null;
	/** All static tags on the package, grouped by context. Static tags are derived from the package's properties at request time and carry a 'context' (rather than a tag type). Includes format-specific badges and the package's architecture, subtype, and extension. */
	tags_static?: { [key: string]: Array<string> } | null;
	type_display?: string | null;
	/** The date this package was uploaded. */
	uploaded_at?: string | null;
	uploader?: string | null;
	uploader_url?: string | null;
	/** The raw version for this package. */
	version?: string | null;
	version_orig?: string | null;
	/** Deprecated. The URL of the package's vulnerability scan results. */
	vulnerability_scan_results_url?: string | null;
};

export type CloudsmithRpmUpstream = {
	/** The authentication mode to use when accessing this upstream. */
	auth_mode?: string | null;
	/** Secret to provide with requests to upstream. */
	auth_secret?: string | null;
	/** Username to provide with requests to upstream. */
	auth_username?: string | null;
	/** Whether the upstream is available for use. */
	available?: boolean | null;
	/** Whether the upstream can be reindexed. */
	can_reindex?: boolean | null;
	/** The datetime the upstream source was created. */
	created_at?: string | null;
	disable_reason?: string | null;
	/** Human-readable explanation of why this upstream is disabled */
	disable_reason_text?: string | null;
	/** The distribution version that packages found on this upstream will be associated with. */
	distro_version?: string | null;
	/** The key for extra header #1 to send to upstream. */
	extra_header_1?: string | null;
	/** The key for extra header #2 to send to upstream. */
	extra_header_2?: string | null;
	/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
	extra_value_1?: string | null;
	/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
	extra_value_2?: string | null;
	gpg_key_fingerprint_short?: string | null;
	/** A public GPG key to associate with packages found on this upstream. When using the Cloudsmith setup script, this GPG key will be automatically imported on your deployment machines to allow upstream packages to validate and install. */
	gpg_key_inline?: string | null;
	/** When provided, Cloudsmith will fetch, validate, and associate a public GPG key found at the provided URL. When using the Cloudsmith setup script, this GPG key will be automatically imported on your deployment machines to allow upstream packages to validate and install. */
	gpg_key_url?: string | null;
	/** The GPG signature verification mode for this upstream. */
	gpg_verification?: string | null;
	/** Whether the upstream has failed signature verification. */
	has_failed_signature_verification?: boolean | null;
	/** When checked, source packages will be available from this upstream. */
	include_sources?: boolean | null;
	/** The number of packages available in this upstream source */
	index_package_count?: number | null;
	/** The current indexing status of this upstream source */
	index_status?: string | null;
	/** Whether or not this upstream is active and ready for requests. */
	is_active?: boolean | null;
	/** The last time this upstream source was indexed */
	last_indexed?: string | null;
	/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
	mode?: string | null;
	/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
	name?: string | null;
	/** When true, this upstream source is pending validation. */
	pending_validation?: boolean | null;
	/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
	priority?: number | null;
	slug_perm?: string | null;
	updated_at?: string | null;
	/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
	upstream_url?: string | null;
	/** The signature verification status for this upstream. */
	verification_status?: string | null;
	/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
	verify_ssl?: boolean | null;
};

export type CloudsmithRubyPackageUpload = {
	architectures?: Array<CloudsmithArchitecture> | null;
	cdn_url?: string | null;
	checksum_md5?: string | null;
	checksum_sha1?: string | null;
	checksum_sha256?: string | null;
	checksum_sha512?: string | null;
	/** A checksum of all of the package's dependencies. */
	dependencies_checksum_md5?: string | null;
	dependencies_url?: string | null;
	/** A textual description of this package. */
	description?: string | null;
	display_name?: string | null;
	/** Where the package originated, for example: 'upstream' (proxied/cached from a configured upstream), 'connected_repository' (blended in from a connected target repository), or 'manual_upload' (uploaded directly to Cloudsmith). */
	display_source?: string | null;
	distro?: CloudsmithDistribution | null;
	distro_version?: CloudsmithDistributionVersion | null;
	downloads?: number | null;
	/** The epoch of the package version (if any). */
	epoch?: number | null;
	extension?: string | null;
	filename?: string | null;
	files?: Array<CloudsmithPackageFile> | null;
	format?: string | null;
	format_url?: string | null;
	/** Amount of storage that will be freed if this package is deleted */
	freeable_storage?: number | null;
	fully_qualified_name?: string | null;
	/** Unique and permanent identifier for the package. */
	identifier_perm?: string | null;
	/** Return a map of identifier field names and their values. */
	identifiers?: { [key: string]: string | null } | null;
	indexed?: boolean | null;
	is_cancellable?: boolean | null;
	is_copyable?: boolean | null;
	is_deleteable?: boolean | null;
	is_downloadable?: boolean | null;
	is_hidden?: boolean | null;
	is_moveable?: boolean | null;
	is_quarantinable?: boolean | null;
	is_quarantined?: boolean | null;
	is_resyncable?: boolean | null;
	/** Deprecated. Whether the package can be scanned for vulnerabilities. */
	is_security_scannable?: boolean | null;
	is_sync_awaiting?: boolean | null;
	is_sync_completed?: boolean | null;
	is_sync_failed?: boolean | null;
	is_sync_in_flight?: boolean | null;
	is_sync_in_progress?: boolean | null;
	/** The license of this package. */
	license?: string | null;
	/** The name of this package. */
	name?: string | null;
	namespace?: string | null;
	namespace_url?: string | null;
	num_files?: number | null;
	origin_repository?: string | null;
	origin_repository_url?: string | null;
	/** Whether the package's SPDX license is OSI-approved. */
	osi_approved?: boolean | null;
	/** The type of package contents. */
	package_type?: number | null;
	/** Whether or not the package has violated any policy. */
	policy_violated?: boolean | null;
	/** The raw license string. */
	raw_license?: string | null;
	/** The release of the package version (if any). */
	release?: string | null;
	/** The release notes for this package (if any). */
	release_notes?: string | null;
	repository?: string | null;
	repository_url?: string | null;
	/** Deprecated. The datetime the security scanning was completed. */
	security_scan_completed_at?: string | null;
	/** Deprecated. The datetime the security scanning was started. */
	security_scan_started_at?: string | null;
	/** Deprecated. The status of security scanning for the package. */
	security_scan_status?: string | null;
	/** Deprecated. The datetime the security scanning status was updated. */
	security_scan_status_updated_at?: string | null;
	self_html_url?: string | null;
	self_url?: string | null;
	self_webapp_url?: string | null;
	signature_url?: string | null;
	/** The calculated size of the package. */
	size?: number | null;
	/** The public unique identifier for the package. */
	slug?: string | null;
	slug_perm?: string | null;
	/** The SPDX license identifier for this package. */
	spdx_license?: string | null;
	/** The synchronisation (in progress) stage of the package. */
	stage?: number | null;
	stage_str?: string | null;
	/** The datetime the package stage was updated at. */
	stage_updated_at?: string | null;
	/** The synchronisation status of the package. */
	status?: number | null;
	/** A textual description for the synchronous status reason (if any */
	status_reason?: string | null;
	status_str?: string | null;
	/** The datetime the package status was updated at. */
	status_updated_at?: string | null;
	status_url?: string | null;
	/** Absolute store path for the package, including store hash and name. */
	store_path?: string | null;
	subtype?: string | null;
	/** A one-liner synopsis of this package. */
	summary?: string | null;
	/** The datetime the package sync was finished at. */
	sync_finished_at?: string | null;
	/** Synchronisation progress (from 0-100) */
	sync_progress?: number | null;
	tags_automatic?: CloudsmithTags | null;
	tags_immutable?: CloudsmithTags | null;
	/** All static tags on the package, grouped by context. Static tags are derived from the package's properties at request time and carry a 'context' (rather than a tag type). Includes format-specific badges and the package's architecture, subtype, and extension. */
	tags_static?: { [key: string]: Array<string> } | null;
	type_display?: string | null;
	/** The date this package was uploaded. */
	uploaded_at?: string | null;
	uploader?: string | null;
	uploader_url?: string | null;
	/** The raw version for this package. */
	version?: string | null;
	version_orig?: string | null;
	/** Deprecated. The URL of the package's vulnerability scan results. */
	vulnerability_scan_results_url?: string | null;
};

export type CloudsmithRubyUpstream = {
	/** The authentication mode to use when accessing this upstream. */
	auth_mode?: string | null;
	/** Secret to provide with requests to upstream. */
	auth_secret?: string | null;
	/** Username to provide with requests to upstream. */
	auth_username?: string | null;
	/** Whether the upstream is available for use. */
	available?: boolean | null;
	/** Whether the upstream can be reindexed. */
	can_reindex?: boolean | null;
	/** The datetime the upstream source was created. */
	created_at?: string | null;
	disable_reason?: string | null;
	/** Human-readable explanation of why this upstream is disabled */
	disable_reason_text?: string | null;
	/** The key for extra header #1 to send to upstream. */
	extra_header_1?: string | null;
	/** The key for extra header #2 to send to upstream. */
	extra_header_2?: string | null;
	/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
	extra_value_1?: string | null;
	/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
	extra_value_2?: string | null;
	/** Whether the upstream has failed signature verification. */
	has_failed_signature_verification?: boolean | null;
	/** The number of packages available in this upstream source */
	index_package_count?: number | null;
	/** The current indexing status of this upstream source */
	index_status?: string | null;
	/** Whether or not this upstream is active and ready for requests. */
	is_active?: boolean | null;
	/** The last time this upstream source was indexed */
	last_indexed?: string | null;
	/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
	mode?: string | null;
	/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
	name?: string | null;
	/** When true, this upstream source is pending validation. */
	pending_validation?: boolean | null;
	/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
	priority?: number | null;
	slug_perm?: string | null;
	updated_at?: string | null;
	/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
	upstream_url?: string | null;
	/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
	verify_ssl?: boolean | null;
};

/** * `UNSAFE` - Unsafe * `UNKNOWN` - Unknown * `QUEUED` - Queued * `SAFE` - Safe * `CAUTION` - Caution */
export type CloudsmithScanSummaryEnum = string;

/** * `AWAITING_SCAN` - Awaiting Security Scan * `SCANNING` - Security Scanning in Progress * `VULNERABLE` - Scan Detected Vulnerabilities * `NOT_VULNERABLE` - Scan Detected No Vulnerabilities * `DISABLED` - Security Scanning Disabled * `FAILED` - Security Scanning Failed * `SKIPPED` - Security… */
export type CloudsmithSecurityScanStatusEnum = string;

export type CloudsmithService = {
	created_at?: string | null;
	created_by?: string | null;
	created_by_url?: string | null;
	/** The description of the service */
	description?: string | null;
	/** The API key of the service */
	key?: string | null;
	/** The time at which the API key will expire. This will only be populated if the Organization has an active API key rule. */
	key_expires_at?: string | null;
	/** The name of the service */
	name?: string | null;
	/** The role of the service. */
	role?: string | null;
	/** The slug of the service */
	slug?: string | null;
	teams?: Array<CloudsmithServiceTeams> | null;
};

export type CloudsmithServiceTeams = {
	/** The name of the team */
	name?: string | null;
	/** The team role associated with the service */
	role?: string | null;
	/** The teams associated with the service */
	slug?: string | null;
};

export type CloudsmithSetPackageStatePolicyAction = {
	/** The order in which this action occurs relative to other actions for the same policy. */
	precedence?: number | null;
	/** The Action identifier. */
	slug_perm?: string | null;
	/** The date and time the policy was created. */
	created_at?: string | null;
	/** The date and time the policy was updated. */
	updated_at?: string | null;
	effect?: string | null;
	package_state?: CloudsmithPackageStateEnum | null;
};

export type CloudsmithSetPackageStatePolicyActionTyped = {
	action_type?: string | null;
} & CloudsmithSetPackageStatePolicyAction;

/** * `LOW` - LOW * `MEDIUM` - MEDIUM * `HIGH` - HIGH * `CRITICAL` - CRITICAL */
export type CloudsmithSeverityEnum = string;

export type CloudsmithSkillsPackageUpload = {
	architectures?: Array<CloudsmithArchitecture> | null;
	cdn_url?: string | null;
	changelog?: string | null;
	checksum_md5?: string | null;
	checksum_sha1?: string | null;
	checksum_sha256?: string | null;
	checksum_sha512?: string | null;
	/** A checksum of all of the package's dependencies. */
	dependencies_checksum_md5?: string | null;
	dependencies_url?: string | null;
	/** A textual description of this package. */
	description?: string | null;
	display_name?: string | null;
	/** Where the package originated, for example: 'upstream' (proxied/cached from a configured upstream), 'connected_repository' (blended in from a connected target repository), or 'manual_upload' (uploaded directly to Cloudsmith). */
	display_source?: string | null;
	distro?: CloudsmithDistribution | null;
	distro_version?: CloudsmithDistributionVersion | null;
	downloads?: number | null;
	/** The epoch of the package version (if any). */
	epoch?: number | null;
	extension?: string | null;
	filename?: string | null;
	files?: Array<CloudsmithPackageFile> | null;
	format?: string | null;
	format_url?: string | null;
	/** Amount of storage that will be freed if this package is deleted */
	freeable_storage?: number | null;
	fully_qualified_name?: string | null;
	/** Unique and permanent identifier for the package. */
	identifier_perm?: string | null;
	/** Return a map of identifier field names and their values. */
	identifiers?: { [key: string]: string | null } | null;
	indexed?: boolean | null;
	is_cancellable?: boolean | null;
	is_copyable?: boolean | null;
	is_deleteable?: boolean | null;
	is_downloadable?: boolean | null;
	is_hidden?: boolean | null;
	is_moveable?: boolean | null;
	is_quarantinable?: boolean | null;
	is_quarantined?: boolean | null;
	is_resyncable?: boolean | null;
	/** Deprecated. Whether the package can be scanned for vulnerabilities. */
	is_security_scannable?: boolean | null;
	is_sync_awaiting?: boolean | null;
	is_sync_completed?: boolean | null;
	is_sync_failed?: boolean | null;
	is_sync_in_flight?: boolean | null;
	is_sync_in_progress?: boolean | null;
	/** The license of this package. */
	license?: string | null;
	name?: string | null;
	namespace?: string | null;
	namespace_url?: string | null;
	num_files?: number | null;
	origin_repository?: string | null;
	origin_repository_url?: string | null;
	/** Whether the package's SPDX license is OSI-approved. */
	osi_approved?: boolean | null;
	/** The type of package contents. */
	package_type?: number | null;
	/** Whether or not the package has violated any policy. */
	policy_violated?: boolean | null;
	/** The raw license string. */
	raw_license?: string | null;
	/** The release of the package version (if any). */
	release?: string | null;
	/** The release notes for this package (if any). */
	release_notes?: string | null;
	repository?: string | null;
	repository_url?: string | null;
	/** Deprecated. The datetime the security scanning was completed. */
	security_scan_completed_at?: string | null;
	/** Deprecated. The datetime the security scanning was started. */
	security_scan_started_at?: string | null;
	/** Deprecated. The status of security scanning for the package. */
	security_scan_status?: string | null;
	/** Deprecated. The datetime the security scanning status was updated. */
	security_scan_status_updated_at?: string | null;
	self_html_url?: string | null;
	self_url?: string | null;
	self_webapp_url?: string | null;
	signature_url?: string | null;
	/** The calculated size of the package. */
	size?: number | null;
	/** The public unique identifier for the package. */
	slug?: string | null;
	slug_perm?: string | null;
	/** The SPDX license identifier for this package. */
	spdx_license?: string | null;
	/** The synchronisation (in progress) stage of the package. */
	stage?: number | null;
	stage_str?: string | null;
	/** The datetime the package stage was updated at. */
	stage_updated_at?: string | null;
	/** The synchronisation status of the package. */
	status?: number | null;
	/** A textual description for the synchronous status reason (if any */
	status_reason?: string | null;
	status_str?: string | null;
	/** The datetime the package status was updated at. */
	status_updated_at?: string | null;
	status_url?: string | null;
	/** Absolute store path for the package, including store hash and name. */
	store_path?: string | null;
	subtype?: string | null;
	/** A one-liner synopsis of this package. */
	summary?: string | null;
	/** The datetime the package sync was finished at. */
	sync_finished_at?: string | null;
	/** Synchronisation progress (from 0-100) */
	sync_progress?: number | null;
	tags_automatic?: CloudsmithTags | null;
	tags_immutable?: CloudsmithTags | null;
	/** All static tags on the package, grouped by context. Static tags are derived from the package's properties at request time and carry a 'context' (rather than a tag type). Includes format-specific badges and the package's architecture, subtype, and extension. */
	tags_static?: { [key: string]: Array<string> } | null;
	type_display?: string | null;
	/** The date this package was uploaded. */
	uploaded_at?: string | null;
	uploader?: string | null;
	uploader_url?: string | null;
	version?: string | null;
	version_orig?: string | null;
	/** Deprecated. The URL of the package's vulnerability scan results. */
	vulnerability_scan_results_url?: string | null;
};

export type CloudsmithSkillsUpstream = {
	/** The authentication mode to use when accessing this upstream. */
	auth_mode?: string | null;
	/** Secret to provide with requests to upstream. */
	auth_secret?: string | null;
	/** Username to provide with requests to upstream. */
	auth_username?: string | null;
	/** Whether the upstream is available for use. */
	available?: boolean | null;
	/** Whether the upstream can be reindexed. */
	can_reindex?: boolean | null;
	/** The package types to serve from the upstream: skills, plugins, or both. */
	contents?: string | null;
	/** The datetime the upstream source was created. */
	created_at?: string | null;
	disable_reason?: string | null;
	/** Human-readable explanation of why this upstream is disabled */
	disable_reason_text?: string | null;
	/** The key for extra header #1 to send to upstream. */
	extra_header_1?: string | null;
	/** The key for extra header #2 to send to upstream. */
	extra_header_2?: string | null;
	/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
	extra_value_1?: string | null;
	/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
	extra_value_2?: string | null;
	/** Whether the upstream has failed signature verification. */
	has_failed_signature_verification?: boolean | null;
	/** The number of packages available in this upstream source */
	index_package_count?: number | null;
	/** The current indexing status of this upstream source */
	index_status?: string | null;
	/** Whether or not this upstream is active and ready for requests. */
	is_active?: boolean | null;
	/** The last time this upstream source was indexed */
	last_indexed?: string | null;
	/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
	mode?: string | null;
	/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
	name?: string | null;
	/** When true, this upstream source is pending validation. */
	pending_validation?: boolean | null;
	/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
	priority?: number | null;
	/** Exact ClawHub releases to cache. */
	selections?: Array<CloudsmithSkillsUpstreamSelection> | null;
	slug_perm?: string | null;
	updated_at?: string | null;
	/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
	upstream_url?: string | null;
	/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
	verify_ssl?: boolean | null;
};

export type CloudsmithSkillsUpstreamSelection = {
	/** The skill's ClawHub slug. */
	name?: string | null;
	/** The ClawHub owner handle that publishes the skill. */
	publisher?: string | null;
	/** The exact semantic version of the release. */
	version?: string | null;
};

/** * `UNKNOWN` - Unknown * `SYSTEM` - System * `UPSTREAM` - Upstream * `CUSTOM` - Custom * `THIRD_PARTY` - Third Party */
export type CloudsmithSourceKindEnum = string;

export type CloudsmithStatusBasic = {
	/** The message describing the state of the API. */
	detail?: string | null;
	/** The current version for the Cloudsmith service. */
	version?: string | null;
};

/** * `UNSAFE` - Unsafe * `UNKNOWN` - Unknown * `QUEUED` - Queued * `SAFE` - Safe * `CAUTION` - Caution */
export type CloudsmithStatusEnum = string;

export type CloudsmithStorageAllocatedLimit = {
	configured?: string | null;
	peak?: string | null;
	percentage_used?: string | null;
	plan_limit?: string | null;
	used?: string | null;
	used_pre_deduplication?: string | null;
};

export type CloudsmithStorageAllocatedLimitRaw = {
	configured?: number | null;
	peak?: number | null;
	percentage_used?: number | null;
	plan_limit?: number | null;
	used?: number | null;
	used_pre_deduplication?: number | null;
};

export type CloudsmithStorageRegion = {
	/** Name of the storage region */
	label?: string | null;
	/** Slug for the storage region */
	slug?: string | null;
};

export type CloudsmithStorageUsage = {
	limit?: string | null;
	peak?: string | null;
	percentage?: string | null;
	used?: string | null;
};

export type CloudsmithStorageUsageRaw = {
	limit?: number | null;
	peak?: number | null;
	percentage?: number | null;
	used?: number | null;
};

export type CloudsmithSubtypeEnum = string;

export type CloudsmithSwiftPackageUpload = {
	architectures?: Array<CloudsmithArchitecture> | null;
	/** The name of the author of the package. */
	author_name?: string | null;
	/** The organization of the author. */
	author_org?: string | null;
	cdn_url?: string | null;
	checksum_md5?: string | null;
	checksum_sha1?: string | null;
	checksum_sha256?: string | null;
	checksum_sha512?: string | null;
	/** A checksum of all of the package's dependencies. */
	dependencies_checksum_md5?: string | null;
	dependencies_url?: string | null;
	/** A textual description of this package. */
	description?: string | null;
	display_name?: string | null;
	/** Where the package originated, for example: 'upstream' (proxied/cached from a configured upstream), 'connected_repository' (blended in from a connected target repository), or 'manual_upload' (uploaded directly to Cloudsmith). */
	display_source?: string | null;
	distro?: CloudsmithDistribution | null;
	distro_version?: CloudsmithDistributionVersion | null;
	downloads?: number | null;
	/** The epoch of the package version (if any). */
	epoch?: number | null;
	extension?: string | null;
	filename?: string | null;
	files?: Array<CloudsmithPackageFile> | null;
	format?: string | null;
	format_url?: string | null;
	/** Amount of storage that will be freed if this package is deleted */
	freeable_storage?: number | null;
	fully_qualified_name?: string | null;
	/** Unique and permanent identifier for the package. */
	identifier_perm?: string | null;
	/** Return a map of identifier field names and their values. */
	identifiers?: { [key: string]: string | null } | null;
	indexed?: boolean | null;
	is_cancellable?: boolean | null;
	is_copyable?: boolean | null;
	is_deleteable?: boolean | null;
	is_downloadable?: boolean | null;
	is_hidden?: boolean | null;
	is_moveable?: boolean | null;
	is_quarantinable?: boolean | null;
	is_quarantined?: boolean | null;
	is_resyncable?: boolean | null;
	/** Deprecated. Whether the package can be scanned for vulnerabilities. */
	is_security_scannable?: boolean | null;
	is_sync_awaiting?: boolean | null;
	is_sync_completed?: boolean | null;
	is_sync_failed?: boolean | null;
	is_sync_in_flight?: boolean | null;
	is_sync_in_progress?: boolean | null;
	/** The license of this package. */
	license?: string | null;
	/** The license URL of this package. */
	license_url?: string | null;
	/** The name of this package. */
	name?: string | null;
	namespace?: string | null;
	namespace_url?: string | null;
	num_files?: number | null;
	origin_repository?: string | null;
	origin_repository_url?: string | null;
	/** Whether the package's SPDX license is OSI-approved. */
	osi_approved?: boolean | null;
	/** The type of package contents. */
	package_type?: number | null;
	/** Whether or not the package has violated any policy. */
	policy_violated?: boolean | null;
	/** The raw license string. */
	raw_license?: string | null;
	/** The URL of the readme for the package. */
	readme_url?: string | null;
	/** The release of the package version (if any). */
	release?: string | null;
	/** The release notes for this package (if any). */
	release_notes?: string | null;
	repository?: string | null;
	/** The URL of the SCM repository for the package. */
	repository_url?: string | null;
	/** A scope provides a namespace for related packages within the package registry. */
	scope?: string | null;
	/** Deprecated. The datetime the security scanning was completed. */
	security_scan_completed_at?: string | null;
	/** Deprecated. The datetime the security scanning was started. */
	security_scan_started_at?: string | null;
	/** Deprecated. The status of security scanning for the package. */
	security_scan_status?: string | null;
	/** Deprecated. The datetime the security scanning status was updated. */
	security_scan_status_updated_at?: string | null;
	self_html_url?: string | null;
	self_url?: string | null;
	self_webapp_url?: string | null;
	signature_url?: string | null;
	/** The calculated size of the package. */
	size?: number | null;
	/** The public unique identifier for the package. */
	slug?: string | null;
	slug_perm?: string | null;
	/** The SPDX license identifier for this package. */
	spdx_license?: string | null;
	/** The synchronisation (in progress) stage of the package. */
	stage?: number | null;
	stage_str?: string | null;
	/** The datetime the package stage was updated at. */
	stage_updated_at?: string | null;
	/** The synchronisation status of the package. */
	status?: number | null;
	/** A textual description for the synchronous status reason (if any */
	status_reason?: string | null;
	status_str?: string | null;
	/** The datetime the package status was updated at. */
	status_updated_at?: string | null;
	status_url?: string | null;
	/** Absolute store path for the package, including store hash and name. */
	store_path?: string | null;
	subtype?: string | null;
	/** A one-liner synopsis of this package. */
	summary?: string | null;
	/** The datetime the package sync was finished at. */
	sync_finished_at?: string | null;
	/** Synchronisation progress (from 0-100) */
	sync_progress?: number | null;
	tags_automatic?: CloudsmithTags | null;
	tags_immutable?: CloudsmithTags | null;
	/** All static tags on the package, grouped by context. Static tags are derived from the package's properties at request time and carry a 'context' (rather than a tag type). Includes format-specific badges and the package's architecture, subtype, and extension. */
	tags_static?: { [key: string]: Array<string> } | null;
	type_display?: string | null;
	/** The date this package was uploaded. */
	uploaded_at?: string | null;
	uploader?: string | null;
	uploader_url?: string | null;
	/** The raw version for this package. */
	version?: string | null;
	version_orig?: string | null;
	/** Deprecated. The URL of the package's vulnerability scan results. */
	vulnerability_scan_results_url?: string | null;
};

export type CloudsmithSwiftUpstream = {
	/** The authentication mode to use when accessing this upstream. */
	auth_mode?: string | null;
	/** Secret to provide with requests to upstream. */
	auth_secret?: string | null;
	/** Username to provide with requests to upstream. */
	auth_username?: string | null;
	/** Whether the upstream is available for use. */
	available?: boolean | null;
	/** Whether the upstream can be reindexed. */
	can_reindex?: boolean | null;
	/** The datetime the upstream source was created. */
	created_at?: string | null;
	disable_reason?: string | null;
	/** Human-readable explanation of why this upstream is disabled */
	disable_reason_text?: string | null;
	/** The key for extra header #1 to send to upstream. */
	extra_header_1?: string | null;
	/** The key for extra header #2 to send to upstream. */
	extra_header_2?: string | null;
	/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
	extra_value_1?: string | null;
	/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
	extra_value_2?: string | null;
	/** Whether the upstream has failed signature verification. */
	has_failed_signature_verification?: boolean | null;
	/** The number of packages available in this upstream source */
	index_package_count?: number | null;
	/** The current indexing status of this upstream source */
	index_status?: string | null;
	/** Whether or not this upstream is active and ready for requests. */
	is_active?: boolean | null;
	/** The last time this upstream source was indexed */
	last_indexed?: string | null;
	/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
	mode?: string | null;
	/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
	name?: string | null;
	/** When true, this upstream source is pending validation. */
	pending_validation?: boolean | null;
	/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
	priority?: number | null;
	slug_perm?: string | null;
	updated_at?: string | null;
	/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
	upstream_url?: string | null;
	/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
	verify_ssl?: boolean | null;
};

/** All tags on the package, grouped by tag type. This includes immutable tags, but doesn't distinguish them from mutable. To see which tags are immutable specifically, see the tags_immutable field. */
export type CloudsmithTags = Record<string, CloudsmithJsonValue>;

export type CloudsmithTerraformPackageUpload = {
	architectures?: Array<CloudsmithArchitecture> | null;
	cdn_url?: string | null;
	checksum_md5?: string | null;
	checksum_sha1?: string | null;
	checksum_sha256?: string | null;
	checksum_sha512?: string | null;
	/** A checksum of all of the package's dependencies. */
	dependencies_checksum_md5?: string | null;
	dependencies_url?: string | null;
	/** A textual description of this package. */
	description?: string | null;
	display_name?: string | null;
	/** Where the package originated, for example: 'upstream' (proxied/cached from a configured upstream), 'connected_repository' (blended in from a connected target repository), or 'manual_upload' (uploaded directly to Cloudsmith). */
	display_source?: string | null;
	distro?: CloudsmithDistribution | null;
	distro_version?: CloudsmithDistributionVersion | null;
	downloads?: number | null;
	/** The epoch of the package version (if any). */
	epoch?: number | null;
	extension?: string | null;
	filename?: string | null;
	files?: Array<CloudsmithPackageFile> | null;
	format?: string | null;
	format_url?: string | null;
	/** Amount of storage that will be freed if this package is deleted */
	freeable_storage?: number | null;
	fully_qualified_name?: string | null;
	/** Unique and permanent identifier for the package. */
	identifier_perm?: string | null;
	/** Return a map of identifier field names and their values. */
	identifiers?: { [key: string]: string | null } | null;
	indexed?: boolean | null;
	is_cancellable?: boolean | null;
	is_copyable?: boolean | null;
	is_deleteable?: boolean | null;
	is_downloadable?: boolean | null;
	is_hidden?: boolean | null;
	is_moveable?: boolean | null;
	is_quarantinable?: boolean | null;
	is_quarantined?: boolean | null;
	is_resyncable?: boolean | null;
	/** Deprecated. Whether the package can be scanned for vulnerabilities. */
	is_security_scannable?: boolean | null;
	is_sync_awaiting?: boolean | null;
	is_sync_completed?: boolean | null;
	is_sync_failed?: boolean | null;
	is_sync_in_flight?: boolean | null;
	is_sync_in_progress?: boolean | null;
	/** The license of this package. */
	license?: string | null;
	/** The name of this package. */
	name?: string | null;
	namespace?: string | null;
	namespace_url?: string | null;
	num_files?: number | null;
	origin_repository?: string | null;
	origin_repository_url?: string | null;
	/** Whether the package's SPDX license is OSI-approved. */
	osi_approved?: boolean | null;
	/** The type of package contents. */
	package_type?: number | null;
	/** Whether or not the package has violated any policy. */
	policy_violated?: boolean | null;
	/** The raw license string. */
	raw_license?: string | null;
	/** The release of the package version (if any). */
	release?: string | null;
	/** The release notes for this package (if any). */
	release_notes?: string | null;
	repository?: string | null;
	repository_url?: string | null;
	/** Deprecated. The datetime the security scanning was completed. */
	security_scan_completed_at?: string | null;
	/** Deprecated. The datetime the security scanning was started. */
	security_scan_started_at?: string | null;
	/** Deprecated. The status of security scanning for the package. */
	security_scan_status?: string | null;
	/** Deprecated. The datetime the security scanning status was updated. */
	security_scan_status_updated_at?: string | null;
	self_html_url?: string | null;
	self_url?: string | null;
	self_webapp_url?: string | null;
	signature_url?: string | null;
	/** The calculated size of the package. */
	size?: number | null;
	/** The public unique identifier for the package. */
	slug?: string | null;
	slug_perm?: string | null;
	/** The SPDX license identifier for this package. */
	spdx_license?: string | null;
	/** The synchronisation (in progress) stage of the package. */
	stage?: number | null;
	stage_str?: string | null;
	/** The datetime the package stage was updated at. */
	stage_updated_at?: string | null;
	/** The synchronisation status of the package. */
	status?: number | null;
	/** A textual description for the synchronous status reason (if any */
	status_reason?: string | null;
	status_str?: string | null;
	/** The datetime the package status was updated at. */
	status_updated_at?: string | null;
	status_url?: string | null;
	/** Absolute store path for the package, including store hash and name. */
	store_path?: string | null;
	subtype?: string | null;
	/** A one-liner synopsis of this package. */
	summary?: string | null;
	/** The datetime the package sync was finished at. */
	sync_finished_at?: string | null;
	/** Synchronisation progress (from 0-100) */
	sync_progress?: number | null;
	tags_automatic?: CloudsmithTags | null;
	tags_immutable?: CloudsmithTags | null;
	/** All static tags on the package, grouped by context. Static tags are derived from the package's properties at request time and carry a 'context' (rather than a tag type). Includes format-specific badges and the package's architecture, subtype, and extension. */
	tags_static?: { [key: string]: Array<string> } | null;
	type_display?: string | null;
	/** The date this package was uploaded. */
	uploaded_at?: string | null;
	uploader?: string | null;
	uploader_url?: string | null;
	/** The raw version for this package. */
	version?: string | null;
	version_orig?: string | null;
	/** Deprecated. The URL of the package's vulnerability scan results. */
	vulnerability_scan_results_url?: string | null;
};

export type CloudsmithUsage = {
	limit?: string | null;
	percentage?: string | null;
	used?: string | null;
};

export type CloudsmithUsageFieldset = {
	display?: CloudsmithUsageLimits | null;
	raw?: CloudsmithUsageLimitsRaw | null;
};

export type CloudsmithUsageLimits = {
	bandwidth?: CloudsmithAllocatedLimit | null;
	storage?: CloudsmithStorageAllocatedLimit | null;
};

export type CloudsmithUsageLimitsRaw = {
	bandwidth?: CloudsmithAllocatedLimitRaw | null;
	storage?: CloudsmithStorageAllocatedLimitRaw | null;
};

export type CloudsmithUsageRaw = {
	limit?: number | null;
	percentage?: number | null;
	used?: number | null;
};

export type CloudsmithUserAuthenticationToken = {
	/** The time at which the API key was created. */
	created?: string | null;
	/** The unique API key used for authentication. This will be obfuscated on read-only HTTP methods. */
	key?: string | null;
	/** The slug_perm for token. */
	slug_perm?: string | null;
};

export type CloudsmithUserBrief = {
	/** If true then you're logged in as a user. */
	authenticated?: boolean | null;
	/** Your email address that we use to contact you. This is only visible to you. */
	email?: string | null;
	/** The full name of the user (if any). */
	name?: string | null;
	/** The URL for the full profile of the user. */
	profile_url?: string | null;
	self_url?: string | null;
	slug?: string | null;
	slug_perm?: string | null;
};

export type CloudsmithUserProfile = {
	company?: string | null;
	first_name?: string | null;
	job_title?: string | null;
	joined_at?: string | null;
	last_name?: string | null;
	name?: string | null;
	slug?: string | null;
	slug_perm?: string | null;
	/** Your tagline is a sentence about you. Make it funny. Make it professional. Either way, it's public and it represents who you are. */
	tagline?: string | null;
	url?: string | null;
};

/** * `USER` - User * `SERVICE` - Service */
export type CloudsmithUserTypeEnum = string;

export type CloudsmithVagrantPackageUpload = {
	architectures?: Array<CloudsmithArchitecture> | null;
	cdn_url?: string | null;
	checksum_md5?: string | null;
	checksum_sha1?: string | null;
	checksum_sha256?: string | null;
	checksum_sha512?: string | null;
	/** A checksum of all of the package's dependencies. */
	dependencies_checksum_md5?: string | null;
	dependencies_url?: string | null;
	/** A textual description of this package. */
	description?: string | null;
	display_name?: string | null;
	/** Where the package originated, for example: 'upstream' (proxied/cached from a configured upstream), 'connected_repository' (blended in from a connected target repository), or 'manual_upload' (uploaded directly to Cloudsmith). */
	display_source?: string | null;
	distro?: CloudsmithDistribution | null;
	distro_version?: CloudsmithDistributionVersion | null;
	downloads?: number | null;
	/** The epoch of the package version (if any). */
	epoch?: number | null;
	extension?: string | null;
	filename?: string | null;
	files?: Array<CloudsmithPackageFile> | null;
	format?: string | null;
	format_url?: string | null;
	/** Amount of storage that will be freed if this package is deleted */
	freeable_storage?: number | null;
	fully_qualified_name?: string | null;
	/** Unique and permanent identifier for the package. */
	identifier_perm?: string | null;
	/** Return a map of identifier field names and their values. */
	identifiers?: { [key: string]: string | null } | null;
	indexed?: boolean | null;
	is_cancellable?: boolean | null;
	is_copyable?: boolean | null;
	is_deleteable?: boolean | null;
	is_downloadable?: boolean | null;
	is_hidden?: boolean | null;
	is_moveable?: boolean | null;
	is_quarantinable?: boolean | null;
	is_quarantined?: boolean | null;
	is_resyncable?: boolean | null;
	/** Deprecated. Whether the package can be scanned for vulnerabilities. */
	is_security_scannable?: boolean | null;
	is_sync_awaiting?: boolean | null;
	is_sync_completed?: boolean | null;
	is_sync_failed?: boolean | null;
	is_sync_in_flight?: boolean | null;
	is_sync_in_progress?: boolean | null;
	/** The license of this package. */
	license?: string | null;
	/** The name of this package. */
	name?: string | null;
	namespace?: string | null;
	namespace_url?: string | null;
	num_files?: number | null;
	origin_repository?: string | null;
	origin_repository_url?: string | null;
	/** Whether the package's SPDX license is OSI-approved. */
	osi_approved?: boolean | null;
	/** The type of package contents. */
	package_type?: number | null;
	/** Whether or not the package has violated any policy. */
	policy_violated?: boolean | null;
	/** The virtual machine provider for the box. */
	provider?: string | null;
	/** The raw license string. */
	raw_license?: string | null;
	/** The release of the package version (if any). */
	release?: string | null;
	/** The release notes for this package (if any). */
	release_notes?: string | null;
	repository?: string | null;
	repository_url?: string | null;
	/** Deprecated. The datetime the security scanning was completed. */
	security_scan_completed_at?: string | null;
	/** Deprecated. The datetime the security scanning was started. */
	security_scan_started_at?: string | null;
	/** Deprecated. The status of security scanning for the package. */
	security_scan_status?: string | null;
	/** Deprecated. The datetime the security scanning status was updated. */
	security_scan_status_updated_at?: string | null;
	self_html_url?: string | null;
	self_url?: string | null;
	self_webapp_url?: string | null;
	signature_url?: string | null;
	/** The calculated size of the package. */
	size?: number | null;
	/** The public unique identifier for the package. */
	slug?: string | null;
	slug_perm?: string | null;
	/** The SPDX license identifier for this package. */
	spdx_license?: string | null;
	/** The synchronisation (in progress) stage of the package. */
	stage?: number | null;
	stage_str?: string | null;
	/** The datetime the package stage was updated at. */
	stage_updated_at?: string | null;
	/** The synchronisation status of the package. */
	status?: number | null;
	/** A textual description for the synchronous status reason (if any */
	status_reason?: string | null;
	status_str?: string | null;
	/** The datetime the package status was updated at. */
	status_updated_at?: string | null;
	status_url?: string | null;
	/** Absolute store path for the package, including store hash and name. */
	store_path?: string | null;
	subtype?: string | null;
	/** A one-liner synopsis of this package. */
	summary?: string | null;
	/** The datetime the package sync was finished at. */
	sync_finished_at?: string | null;
	/** Synchronisation progress (from 0-100) */
	sync_progress?: number | null;
	tags_automatic?: CloudsmithTags | null;
	tags_immutable?: CloudsmithTags | null;
	/** All static tags on the package, grouped by context. Static tags are derived from the package's properties at request time and carry a 'context' (rather than a tag type). Includes format-specific badges and the package's architecture, subtype, and extension. */
	tags_static?: { [key: string]: Array<string> } | null;
	type_display?: string | null;
	/** The date this package was uploaded. */
	uploaded_at?: string | null;
	uploader?: string | null;
	uploader_url?: string | null;
	/** The raw version for this package. */
	version?: string | null;
	version_orig?: string | null;
	/** Deprecated. The URL of the package's vulnerability scan results. */
	vulnerability_scan_results_url?: string | null;
};

/** Extended OSV Affected serializer for frontend consumption. Uses WebOSVSeveritySerializer to include parsed CVSS components. */
export type CloudsmithWebOSVAffected = {
	/** a JSON object holding additional information about the vulnerability as defined by the database from which the record was obtained. The meaning of the values within the object is entirely defined by the database. In general, the canonical database for a particular ecosystem should record its… */
	database_specific?: CloudsmithJsonValue | null;
	/** A JSON object holding additional information about the vulnerability as defined by the ecosystem for which the record applies. The meaning of the values within the object is entirely defined by the ecosystem. For example, the Go ecosystem includes here information about the affected functions… */
	ecosystem_specific?: CloudsmithJsonValue | null;
	package?: CloudsmithPolicyOSVPackage | null;
	/** The affected object’s ranges field is a JSON array of objects describing the affected ranges of versions. In the range object, the type property is required. It specifies the type of version range being recorded and defines the interpretation of the events object’s introduced, fixed, and any… */
	ranges?: CloudsmithJsonValue | null;
	severity?: Array<CloudsmithWebOSVSeverity> | null;
	versions?: Array<string> | null;
};

/** Parsed CVSS details extracted from a CVSS severity entry. */
export type CloudsmithWebOSVCvss = {
	/** The original CVSS vector string. */
	vector?: string | null;
	/** The numerical CVSS base score. */
	base_score?: number | null;
	/** The CVSS version (e.g. '2.0', '3.0', '3.1', '4.0'). */
	version?: string | null;
	/** Parsed metric groups for display. */
	groups?: Array<CloudsmithJsonValue> | null;
};

/** Extended OSV Severity serializer for frontend consumption. Reshapes the raw OSV severity entry for display: - ``label`` — normalized severity label (e.g. "critical", "high") - ``raw_label`` — original vendor label when it differs from ``label`` (non-CVSS types only) - ``cvss`` — present only for… */
export type CloudsmithWebOSVSeverity = {
	/** The type of severity being described. OSV schema types (CVSS_V4, CVSS_V3, CVSS_V2, Ubuntu) or OTHER for vendor-provided labels. * `Ubuntu` - An "Ubuntu" severity type indicates that the associated score is a lowercased string representing the Ubuntu priority. If a severity has this type, the… */
	type?: CloudsmithWebOSVSeverityTypeEnum | null;
	/** The origin of the severity score (NVD, CNA, or SELF). SELF is implied when the source is not provided. * `NVD` - The score was assigned by the National Vulnerability Database (NVD). * `CNA` - The score was assigned by a CVE Numbering Authority (CNA). * `SELF` - The score was assigned by the… */
	source?: CloudsmithPolicyOSVSeveritySourceEnum | null;
	/** CVSS details including vector, base_score, and parsed metric groups. Only populated for CVSS severity types. */
	cvss?: CloudsmithWebOSVCvss | null;
	/** Normalized severity label derived from the CVSS vector or vendor-provided label (e.g. 'critical', 'high', 'medium', 'low'). */
	label?: string | null;
	/** The original severity label as provided in the OSV data, included only when it differs from the normalized label. */
	raw_label?: string | null;
};

/** Per-severity OSV vulnerability counts for non-hidden matches. Requires Ultra plan. */
export type CloudsmithWebOSVSeverityCounts = {
	critical?: number | null;
	high?: number | null;
	low?: number | null;
	malware?: number | null;
	medium?: number | null;
	total?: number | null;
	unknown?: number | null;
} | null;

/** * `Ubuntu` - An "Ubuntu" severity type indicates that the associated score is a lowercased string representing the Ubuntu priority. If a severity has this type, the associated "score" will be one of "negligible", "low", "medium", "high", or "critical". See… */
export type CloudsmithWebOSVSeverityTypeEnum = string;

/** Extended OSV Vulnerability serializer for frontend consumption. Extends PolicyOSVVulnerabilitySerializer with additional fields or formatting without leaking these changes into EPM. */
export type CloudsmithWebOSVVulnerability = {
	affected?: Array<CloudsmithWebOSVAffected> | null;
	/** A list of IDs of the same vulnerability in other databases. This allows one database to claim that its own entry describes the same vulnerability as one or more entries in other databases. Note that the vulnerability IDs referenced here may or may not exist in the overall data set. Aliases… */
	aliases?: Array<string> | null;
	/** A JSON array providing a way to give credit for the discovery, confirmation, patch, or other events in the life cycle of a vulnerability. Each of the objects in the credits array must contain at minimum a name field specifying the name of the individual or entity being credited, using whatever… */
	credits?: CloudsmithJsonValue | null;
	/** Additional information about the vulnerability as defined by the database from which the record was obtained. This is a JSON object with unspecified fields, and the meaning of the values within the object is entirely defined by the database. */
	database_specific?: CloudsmithJsonValue | null;
	/** Additional English textual details about the vulnerability. This field contains CommonMark markdown (a subset of GitHub-Flavored Markdown). */
	details?: string | null;
	id?: string | null;
	/** The time the osv.dev vulnerability entry was last modified. */
	modified?: string | null;
	/** The time the entry should be considered to have been published */
	published?: string | null;
	/** a list of JSON objects describing references. Each object has a string field type specifying the type of reference, and a string field url. The url is the fully-qualified URL (including the scheme, typically “https://”) linking to additional information, advisories, issue tracker entries, and so… */
	references?: CloudsmithJsonValue | null;
	/** A list of closely related vulnerabilities, such as a similar but completely different vulnerability or cases that do not satisfy the strict definition of aliases or upstream. Related vulnerabilities are symmetric but not transitive. */
	related?: Array<string> | null;
	/** The version of the OSV schema a particular vulnerability was exported with. The value should be a string matching the OSV Schema version, which follows the SemVer 2.0.0 format, with no leading “v” prefix. If no value is specified, it should be assumed to be 1.0.0, matching version 1.0 of the OSV… */
	schema_version?: string | null;
	severity?: Array<CloudsmithWebOSVSeverity> | null;
	/** A one-line, English textual summary of the vulnerability. It is recommended that this field be kept short, on the order of no more than 120 characters. */
	summary?: string | null;
	/** A list of IDs of upstream vulnerabilities that are referred to by the vulnerability entry. For example, a downstream package ecosystem (such as a Linux distribution) may issue its own advisories that include (possibly multiple) upstream vulnerabilities. Upstream should be considered transitive… */
	upstream?: Array<string> | null;
	/** The time the entry should be considered to have been withdrawn. If the field is missing, then the entry has not been withdrawn. Any rationale for why the vulnerability has been withdrawn should go into the summary text. */
	withdrawn?: string | null;
	/** The vulnerability identifier (alias for 'id' field). */
	vulnerability_id?: string | null;
	/** The CVE identifier for the vulnerability, if it exists. */
	cve_id?: string | null;
	/** The vulnerability title (alias for 'summary' field). */
	title?: string | null;
	/** The source database of the vulnerability, extracted from the vulnerability ID prefix (e.g., 'GHSA', 'CVE', 'PYSEC', 'MAL'). */
	source?: string | null;
	/** The full name of the source database (e.g., 'GitHub Security Advisory Database', 'National Vulnerability Database'). */
	source_name?: string | null;
	/** The Package URL (purl) of the first affected package, if available. */
	purl?: string | null;
	/** The name of the first affected package, if available. */
	package_name?: string | null;
	/** The highest-version severity score available, preferring affected object > severity object, then preferring CVSS V4 > V3.1 > V3 > V2 > vendor severity. */
	best_severity?: Record<string, CloudsmithJsonValue> | null;
	/** The severity with the highest numerical score or label across all affected entries and the vulnerability. */
	highest_severity?: Record<string, CloudsmithJsonValue> | null;
	/** Whether this vulnerability is classified as malware (MAL- prefix or CWE-506). */
	is_malware?: boolean | null;
	/** The EPSS score of the vulnerability's CVE (cve_id), if it has one. */
	epss?: CloudsmithPolicyEPSSScore | null;
};

/** Severity counts for one package, each null when the package has no summary. */
export type CloudsmithWebPackageOSVSeverityCounts = {
	total?: number | null;
	malware?: number | null;
	critical?: number | null;
	high?: number | null;
	medium?: number | null;
	low?: number | null;
	unknown?: number | null;
};

export type CloudsmithWebPackageVulnerabilitySummary = {
	/** The unique identifier for the package. */
	slug_perm?: string | null;
	/** The repository this package belongs to. */
	repository?: string | null;
	/** The package name. */
	name?: string | null;
	/** The package version. */
	version?: string | null;
	downloads?: number | null;
	format?: string | null;
	/** The synchronisation status of the package. */
	status?: string | null;
	/** When the package was uploaded. */
	uploaded_at?: string | null;
	/** Breakdown of vulnerabilities by severity level. */
	vulnerability_counts?: { [key: string]: number } | null;
};

export type CloudsmithWebhookTemplate = {
	event?: string | null;
	template?: string | null;
} | null;

export type CloudsmithOperationInputs = {
	'analytics.listPackageLogs': {
		/** End of the time range to filter logs. End time is exclusive, i.e. an end time of `2025-01-01` results in a query that returns logs with a timestamp of _before_ `2025-01-01T00:00:00`. */
		end_time?: string;
		/** Type of sync action by which to filter logs (e.g. SYNC, DELETE, COPY). Multiple actions can be provided e.g. `event_action=SYNC&event_action=DELETE`. */
		event_action?: Array<
			| 'SYNC'
			| 'DELETE'
			| 'COPY'
			| 'MOVE'
			| 'RESYNC'
			| 'REPUBLISH'
			| 'UNPUBLISH'
			| 'TAGS_CHANGED'
			| 'QUARANTINE'
			| 'RESTORE'
			| 'POLICY_VIOLATION'
			| 'HARD_DELETE'
			| 'HIDDEN'
		>;
		/** Actor slug or unique identifier (slug-perm) by which to filter logs. Multiple actors can be provided e.g. `event_actor=my-user&event_actor=W9iD9l2rNnrk`. */
		event_actor?: Array<string>;
		/** Type of actor by which to filter logs (e.g. USER, SERVICE). Multiple types can be provided e.g. `event_actor_type=USER&event_actor_type=SERVICE`. */
		event_actor_type?: Array<'USER' | 'SERVICE'>;
		/** Response format. Use `json` (default) for a paginated JSON response, or `csv` to download the results as CSV. */
		format?: 'csv' | 'json';
		/** Package name or unique identifier (slug-perm) by which to filter logs. Multiple values can be provided e.g. `package=my-package&package=W9iD9l2rNnrk`. */
		package?: Array<string>;
		/** Type of package formats by which to filter logs (e.g. Nuget, Cargo, Raw). Multiple formats can be provided e.g. `package_format=Nuget&package_format=Cargo`. */
		package_format?: Array<
			| 'DEB'
			| 'RPM'
			| 'RUBY'
			| 'PYTHON'
			| 'MAVEN'
			| 'BOWER'
			| 'DOCKER'
			| 'RAW'
			| 'CHOCOLATEY'
			| 'NPM'
			| 'NUGET'
			| 'VAGRANT'
			| 'COMPOSER'
			| 'ALPINE'
			| 'HELM'
			| 'CONAN'
			| 'CARGO'
			| 'LUAROCKS'
			| 'CRAN'
			| 'GO'
			| 'DART'
			| 'COCOAPODS'
			| 'TERRAFORM'
			| 'P2'
			| 'CONDA'
			| 'HEX'
			| 'SWIFT'
			| 'HUGGINGFACE'
			| 'GENERIC'
			| 'VSX'
			| 'MCP'
			| 'NIX'
			| 'SKILLS'
		>;
		/** A page number within the paginated result set. */
		page?: number;
		/** Number of results to return per page. */
		page_size?: number;
		/** A search string for filtering logs. Legal prefixes are `package` (alias `name`), `package_format` (alias `format`), `event_action`, `event_actor`, `event_actor_type`, `repository` and `version`; a term with no prefix matches the package name or identifier. Boolean operators may be used to… */
		query?: string;
		/** List of repositories for filtering logs. Multiple repositories can be provided e.g. `repository=test-repo&repository=another-repo`. */
		repository?: Array<string>;
		/** Start of the time range to filter logs. Start time is inclusive, i.e. a start time of `2025-01-01` results in a query that returns logs with a timestamp starting from `2025-01-01T00:00:00`. */
		start_time?: string;
		/** The `name` of the Workspace. */
		workspace: string;
	};
	'auditLog.listForRepo': {
		owner: string;
		repo: string;
		/** A page number within the paginated result set. */
		page?: number;
		/** Number of results to return per page. */
		page_size?: number;
		/** A search term for querying events, actors, or timestamps of log records. */
		query?: string;
	};
	'auditLog.listForWorkspace': {
		owner: string;
		/** A page number within the paginated result set. */
		page?: number;
		/** Number of results to return per page. */
		page_size?: number;
		/** A search term for querying events, actors, or timestamps of log records. */
		query?: string;
	};
	'badges.getVersion': {
		owner: string;
		repo: string;
		package_format: string;
		package_name: string;
		package_version: string;
		package_identifiers: string;
		/** Badge token to authenticate for private packages */
		badge_token?: string;
		/** Override the shields.io badge cacheSeconds value. */
		cacheSeconds?: string;
		/** Override the shields.io badge color value. */
		color?: string;
		/** Override the shields.io badge label value. */
		label?: string;
		/** Override the shields.io badge labelColor value. */
		labelColor?: string;
		/** Override the shields.io badge logoColor value. */
		logoColor?: string;
		/** Override the shields.io badge logoWidth value. */
		logoWidth?: string;
		/** If true, badge will be rendered */
		render?: boolean;
		/** If true, a shields response will be generated */
		shields?: boolean;
		/** If true, for latest version badges a '(latest)' suffix is added */
		show_latest?: boolean;
		/** Override the shields.io badge style value. */
		style?: string;
	};
	'broadcasts.createToken': {
		org: string;
		/** Repository entitlement token used to authorize the creation of a broadcast token */
		entitlement_token: string;
		/** Token expiry time in seconds (optional, defaults to 3600 seconds) */
		expires_in?: number;
	};
	'distros.get': {
		slug: string;
	};
	'distros.list': Record<string, never>;
	'entitlements.create': {
		owner: string;
		repo: string;
		/** Show entitlement token strings in results */
		show_tokens?: boolean;
		/** If checked, a EULA acceptance is required for this token. */
		eula_required?: boolean;
		/** If enabled, the token will allow downloads based on configured restrictions (if any). */
		is_active?: boolean;
		/** The maximum download bandwidth allowed for the token. Values are expressed as the selected unit of bandwidth. Please note that since downloads are calculated asynchronously (after the download happens), the limit may not be imposed immediately but at a later point. */
		limit_bandwidth?: number | null;
		limit_bandwidth_unit?:
			| 'Byte'
			| 'Kilobyte'
			| 'Megabyte'
			| 'Gigabyte'
			| 'Terabyte'
			| 'Petabyte'
			| 'Exabyte'
			| 'Zettabyte'
			| 'Yottabyte'
			| null;
		/** The starting date/time the token is allowed to be used from. */
		limit_date_range_from?: string | null;
		/** The ending date/time the token is allowed to be used until. */
		limit_date_range_to?: string | null;
		/** The maximum number of unique clients allowed for the token. Please note that since clients are calculated asynchronously (after the download happens), the limit may not be imposed immediately but at a later point. */
		limit_num_clients?: number | null;
		/** The maximum number of downloads allowed for the token. Please note that since downloads are calculated asynchronously (after the download happens), the limit may not be imposed immediately but at a later point. */
		limit_num_downloads?: number | null;
		/** The package-based search query to apply to restrict downloads to. This uses the same syntax as the standard search used for repositories, and also supports boolean logic operators such as OR/AND/NOT and parentheses for grouping. This will still allow access to non-package files, such as metadata. */
		limit_package_query?: string | null;
		/** THIS WILL SOON BE DEPRECATED, please use limit_package_query instead. The path-based search query to apply to restrict downloads to. This supports boolean logic operators such as OR/AND/NOT and parentheses for grouping. The path evaluated does not include the domain name, the namespace, the… */
		limit_path_query?: string | null;
		metadata?: Record<string, CloudsmithJsonValue> | null;
		name: string;
		/** The time at which the scheduled reset period has elapsed and the token limits were automatically reset to zero. */
		scheduled_reset_at?: string | null;
		scheduled_reset_period?:
			| 'Never Reset'
			| 'Daily'
			| 'Weekly'
			| 'Fortnightly'
			| 'Monthly'
			| 'Bi-Monthly'
			| 'Quarterly'
			| 'Every 6 months'
			| 'Annual'
			| null;
		token?: string;
	};
	'entitlements.delete': {
		owner: string;
		repo: string;
		identifier: string;
	};
	'entitlements.disable': {
		owner: string;
		repo: string;
		identifier: string;
	};
	'entitlements.enable': {
		owner: string;
		repo: string;
		identifier: string;
	};
	'entitlements.get': {
		owner: string;
		repo: string;
		identifier: string;
		/** If true, entitlement identifiers including name will be fuzzy matched. */
		fuzzy?: boolean;
		/** Show entitlement token strings in results */
		show_tokens?: boolean;
	};
	'entitlements.list': {
		owner: string;
		repo: string;
		/** A page number within the paginated result set. */
		page?: number;
		/** Number of results to return per page. */
		page_size?: number;
		/** Show entitlement token strings in results */
		show_tokens?: boolean;
		/** A search term for querying names of entitlements. */
		query?: string;
		/** If true, only include active tokens */
		active?: boolean;
		/** If true, exclude user tokens that belong to other users */
		exclude_other_user_tokens?: boolean;
		/** A field for sorting objects in ascending or descending order. Use `-` prefix for descending order (e.g., `-name`). Available options: name. */
		sort?: string;
	};
	'entitlements.refresh': {
		owner: string;
		repo: string;
		identifier: string;
		/** Show entitlement token strings in results */
		show_tokens?: boolean;
		/** If checked, a EULA acceptance is required for this token. */
		eula_required?: boolean;
		/** If enabled, the token will allow downloads based on configured restrictions (if any). */
		is_active?: boolean;
		/** The maximum download bandwidth allowed for the token. Values are expressed as the selected unit of bandwidth. Please note that since downloads are calculated asynchronously (after the download happens), the limit may not be imposed immediately but at a later point. */
		limit_bandwidth?: number | null;
		limit_bandwidth_unit?:
			| 'Byte'
			| 'Kilobyte'
			| 'Megabyte'
			| 'Gigabyte'
			| 'Terabyte'
			| 'Petabyte'
			| 'Exabyte'
			| 'Zettabyte'
			| 'Yottabyte'
			| null;
		/** The starting date/time the token is allowed to be used from. */
		limit_date_range_from?: string | null;
		/** The ending date/time the token is allowed to be used until. */
		limit_date_range_to?: string | null;
		/** The maximum number of unique clients allowed for the token. Please note that since clients are calculated asynchronously (after the download happens), the limit may not be imposed immediately but at a later point. */
		limit_num_clients?: number | null;
		/** The maximum number of downloads allowed for the token. Please note that since downloads are calculated asynchronously (after the download happens), the limit may not be imposed immediately but at a later point. */
		limit_num_downloads?: number | null;
		/** The package-based search query to apply to restrict downloads to. This uses the same syntax as the standard search used for repositories, and also supports boolean logic operators such as OR/AND/NOT and parentheses for grouping. This will still allow access to non-package files, such as metadata. */
		limit_package_query?: string | null;
		/** THIS WILL SOON BE DEPRECATED, please use limit_package_query instead. The path-based search query to apply to restrict downloads to. This supports boolean logic operators such as OR/AND/NOT and parentheses for grouping. The path evaluated does not include the domain name, the namespace, the… */
		limit_path_query?: string | null;
		metadata?: Record<string, CloudsmithJsonValue> | null;
		/** The time at which the scheduled reset period has elapsed and the token limits were automatically reset to zero. */
		scheduled_reset_at?: string | null;
		scheduled_reset_period?:
			| 'Never Reset'
			| 'Daily'
			| 'Weekly'
			| 'Fortnightly'
			| 'Monthly'
			| 'Bi-Monthly'
			| 'Quarterly'
			| 'Every 6 months'
			| 'Annual'
			| null;
		token?: string;
	};
	'entitlements.reset': {
		owner: string;
		repo: string;
		identifier: string;
		/** Show entitlement token strings in results */
		show_tokens?: boolean;
	};
	'entitlements.sync': {
		owner: string;
		repo: string;
		/** Show entitlement token strings in results */
		show_tokens?: boolean;
		/** The source repository slug (in the same owner namespace). */
		source: string;
	};
	'entitlements.togglePrivateBroadcasts': {
		owner: string;
		repo: string;
		identifier: string;
		/** Whether the token should have access to private broadcasts. */
		access_private_broadcasts: boolean;
	};
	'entitlements.update': {
		owner: string;
		repo: string;
		identifier: string;
		/** Show entitlement token strings in results */
		show_tokens?: boolean;
		/** If checked, a EULA acceptance is required for this token. */
		eula_required?: boolean;
		/** If enabled, the token will allow downloads based on configured restrictions (if any). */
		is_active?: boolean;
		/** The maximum download bandwidth allowed for the token. Values are expressed as the selected unit of bandwidth. Please note that since downloads are calculated asynchronously (after the download happens), the limit may not be imposed immediately but at a later point. */
		limit_bandwidth?: number | null;
		limit_bandwidth_unit?:
			| 'Byte'
			| 'Kilobyte'
			| 'Megabyte'
			| 'Gigabyte'
			| 'Terabyte'
			| 'Petabyte'
			| 'Exabyte'
			| 'Zettabyte'
			| 'Yottabyte'
			| null;
		/** The starting date/time the token is allowed to be used from. */
		limit_date_range_from?: string | null;
		/** The ending date/time the token is allowed to be used until. */
		limit_date_range_to?: string | null;
		/** The maximum number of unique clients allowed for the token. Please note that since clients are calculated asynchronously (after the download happens), the limit may not be imposed immediately but at a later point. */
		limit_num_clients?: number | null;
		/** The maximum number of downloads allowed for the token. Please note that since downloads are calculated asynchronously (after the download happens), the limit may not be imposed immediately but at a later point. */
		limit_num_downloads?: number | null;
		/** The package-based search query to apply to restrict downloads to. This uses the same syntax as the standard search used for repositories, and also supports boolean logic operators such as OR/AND/NOT and parentheses for grouping. This will still allow access to non-package files, such as metadata. */
		limit_package_query?: string | null;
		/** THIS WILL SOON BE DEPRECATED, please use limit_package_query instead. The path-based search query to apply to restrict downloads to. This supports boolean logic operators such as OR/AND/NOT and parentheses for grouping. The path evaluated does not include the domain name, the namespace, the… */
		limit_path_query?: string | null;
		metadata?: Record<string, CloudsmithJsonValue> | null;
		name?: string;
		/** The time at which the scheduled reset period has elapsed and the token limits were automatically reset to zero. */
		scheduled_reset_at?: string | null;
		scheduled_reset_period?:
			| 'Never Reset'
			| 'Daily'
			| 'Weekly'
			| 'Fortnightly'
			| 'Monthly'
			| 'Bi-Monthly'
			| 'Quarterly'
			| 'Every 6 months'
			| 'Annual'
			| null;
		token?: string;
	};
	'files.abort': {
		owner: string;
		repo: string;
		identifier: string;
		/** Filename for the package file upload. */
		filename: string;
		/** MD5 checksum for a POST-based package file upload. */
		md5_checksum?: string;
		/** The method to use for package file upload. */
		method?: 'put_parts' | 'put' | 'post' | 'presigned' | 'unsigned_put';
		/** SHA256 checksum for a PUT-based package file upload. */
		sha256_checksum?: string;
	};
	'files.complete': {
		owner: string;
		repo: string;
		identifier: string;
		/** Filename for the package file upload. */
		filename: string;
		/** MD5 checksum for a POST-based package file upload. */
		md5_checksum?: string;
		/** The method to use for package file upload. */
		method?: 'put_parts' | 'put' | 'post' | 'presigned' | 'unsigned_put';
		/** SHA256 checksum for a PUT-based package file upload. */
		sha256_checksum?: string;
	};
	'files.create': {
		owner: string;
		repo: string;
		/** Filename for the package file upload. */
		filename: string;
		/** MD5 checksum for a POST-based package file upload. */
		md5_checksum?: string;
		/** The method to use for package file upload. */
		method?: 'put_parts' | 'put' | 'post' | 'presigned' | 'unsigned_put';
		/** SHA256 checksum for a PUT-based package file upload. */
		sha256_checksum?: string;
	};
	'files.getInfo': {
		owner: string;
		repo: string;
		identifier: string;
		/** The filename of the file being uploaded */
		filename: string;
		/** The part number to be uploaded next */
		part_number?: number;
	};
	'files.validate': {
		owner: string;
		repo: string;
		/** Filename for the package file upload. */
		filename: string;
		/** MD5 checksum for a POST-based package file upload. */
		md5_checksum?: string;
		/** The method to use for package file upload. */
		method?: 'put_parts' | 'put' | 'post' | 'presigned' | 'unsigned_put';
		/** SHA256 checksum for a PUT-based package file upload. */
		sha256_checksum?: string;
	};
	'formats.get': {
		slug: string;
	};
	'formats.list': Record<string, never>;
	'metrics.entitlements.listForRepo': {
		owner: string;
		repo: string;
		/** A page number within the paginated result set. */
		page?: number;
		/** Number of results to return per page. */
		page_size?: number;
		/** Include metrics upto and including this UTC date or UTC datetime. For example '2020-12-31' or '2021-12-13T00:00:00Z'. */
		finish?: string;
		/** Include metrics from and including this UTC date or UTC datetime. For example '2020-12-31' or '2021-12-13T00:00:00Z'. */
		start?: string;
		/** A comma seperated list of tokens (slug perm) to include in the results. */
		tokens?: string;
	};
	'metrics.entitlements.listForWorkspace': {
		owner: string;
		/** A page number within the paginated result set. */
		page?: number;
		/** Number of results to return per page. */
		page_size?: number;
		/** Include metrics upto and including this UTC date or UTC datetime. For example '2020-12-31' or '2021-12-13T00:00:00Z'. */
		finish?: string;
		/** Include metrics from and including this UTC date or UTC datetime. For example '2020-12-31' or '2021-12-13T00:00:00Z'. */
		start?: string;
		/** A comma seperated list of tokens (slug perm) to include in the results. */
		tokens?: string;
	};
	'metrics.packages.list': {
		owner: string;
		repo: string;
		/** A page number within the paginated result set. */
		page?: number;
		/** Number of results to return per page. */
		page_size?: number;
		/** Include metrics upto and including this UTC date or UTC datetime. For example '2020-12-31' or '2021-12-13T00:00:00Z'. */
		finish?: string;
		/** A comma seperated list of packages (slug perm) to include in the results. */
		packages?: string;
		/** Include metrics from and including this UTC date or UTC datetime. For example '2020-12-31' or '2021-12-13T00:00:00Z'. */
		start?: string;
	};
	'namespaces.get': {
		slug: string;
	};
	'namespaces.list': {
		/** A page number within the paginated result set. */
		page?: number;
		/** Number of results to return per page. */
		page_size?: number;
	};
	'oidc.exchangeToken': {
		owner: string;
		/** Serialized OIDC token. */
		oidc_token: string;
		/** Slug for the service account. */
		service_slug: string;
	};
	'orgs.apiKeyRules.create': {
		org: string;
		/** When enabled, API keys that violate the organization's rule will be replaced automatically. */
		enforce_refresh?: boolean;
		/** Whether this rule is currently active and enforced. */
		is_enabled?: boolean;
		/** The maximum permitted age of an API key for use in the organization. API keys older than this will no longer have access until they are refreshed. To disable the rule unset this value. */
		max_age_hours?: number | null;
		/** If set to True, API keys that violate this rule will be replaced immediately after the request is made. There is no way to undo this. */
		refresh_immediately?: boolean;
		/** Specify which account types this rule applies to: all accounts (deprecated — prefer separate service/user rules), service accounts only, or user accounts only. */
		rule_type: 'All Accounts' | 'Service Accounts' | 'User Accounts';
	};
	'orgs.apiKeyRules.delete': {
		org: string;
		slug_perm: string;
	};
	'orgs.apiKeyRules.get': {
		org: string;
		slug_perm: string;
	};
	'orgs.apiKeyRules.list': {
		org: string;
	};
	'orgs.apiKeyRules.replace': {
		org: string;
		slug_perm: string;
		/** When enabled, API keys that violate the organization's rule will be replaced automatically. */
		enforce_refresh?: boolean;
		/** Whether this rule is currently active and enforced. */
		is_enabled?: boolean;
		/** The maximum permitted age of an API key for use in the organization. API keys older than this will no longer have access until they are refreshed. To disable the rule unset this value. */
		max_age_hours?: number | null;
		/** If set to True, API keys that violate this rule will be replaced immediately after the request is made. There is no way to undo this. */
		refresh_immediately?: boolean;
		/** Specify which account types this rule applies to: all accounts (deprecated — prefer separate service/user rules), service accounts only, or user accounts only. */
		rule_type: 'All Accounts' | 'Service Accounts' | 'User Accounts';
	};
	'orgs.apiKeyRules.update': {
		org: string;
		slug_perm: string;
		/** When enabled, API keys that violate the organization's rule will be replaced automatically. */
		enforce_refresh?: boolean;
		/** Whether this rule is currently active and enforced. */
		is_enabled?: boolean;
		/** The maximum permitted age of an API key for use in the organization. API keys older than this will no longer have access until they are refreshed. To disable the rule unset this value. */
		max_age_hours?: number | null;
		/** If set to True, API keys that violate this rule will be replaced immediately after the request is made. There is no way to undo this. */
		refresh_immediately?: boolean;
		/** Specify which account types this rule applies to: all accounts (deprecated — prefer separate service/user rules), service accounts only, or user accounts only. */
		rule_type?: 'All Accounts' | 'Service Accounts' | 'User Accounts';
	};
	'orgs.customDomains.list': {
		org: string;
		/** A page number within the paginated result set. */
		page?: number;
		/** Number of results to return per page. */
		page_size?: number;
	};
	'orgs.delete': {
		org: string;
	};
	'orgs.denyPolicies.create': {
		org: string;
		description?: string | null;
		/** Whether this rule is enabled or disabled. */
		enabled?: boolean;
		name?: string | null;
		/** Packages that match this query will trigger this deny rule. */
		package_query_string: string;
	};
	'orgs.denyPolicies.delete': {
		org: string;
		slug_perm: string;
	};
	'orgs.denyPolicies.get': {
		org: string;
		slug_perm: string;
	};
	'orgs.denyPolicies.list': {
		org: string;
		/** A page number within the paginated result set. */
		page?: number;
		/** Number of results to return per page. */
		page_size?: number;
	};
	'orgs.denyPolicies.replace': {
		org: string;
		slug_perm: string;
		description?: string | null;
		/** Whether this rule is enabled or disabled. */
		enabled?: boolean;
		name?: string | null;
		/** Packages that match this query will trigger this deny rule. */
		package_query_string: string;
	};
	'orgs.denyPolicies.update': {
		org: string;
		slug_perm: string;
		description?: string | null;
		/** Whether this rule is enabled or disabled. */
		enabled?: boolean;
		name?: string | null;
		/** Packages that match this query will trigger this deny rule. */
		package_query_string?: string;
	};
	'orgs.get': {
		org: string;
	};
	'orgs.invites.create': {
		org: string;
		/** The email of the user to be invited. */
		email?: string;
		/** The role to be assigned to the invited user. */
		role?: 'Owner' | 'Manager' | 'Member' | 'Collaborator';
		teams?: Array<CloudsmithOrganizationTeamInviteInput>;
		/** The slug of the user to be invited. */
		user?: string;
	};
	'orgs.invites.delete': {
		org: string;
		slug_perm: string;
	};
	'orgs.invites.extend': {
		org: string;
		slug_perm: string;
	};
	'orgs.invites.list': {
		org: string;
		/** A page number within the paginated result set. */
		page?: number;
		/** Number of results to return per page. */
		page_size?: number;
	};
	'orgs.invites.resend': {
		org: string;
		slug_perm: string;
	};
	'orgs.invites.update': {
		org: string;
		slug_perm: string;
		/** The role to be assigned to the invited user. */
		role?: 'Owner' | 'Manager' | 'Member' | 'Collaborator';
	};
	'orgs.licensePolicies.create': {
		org: string;
		allow_unknown_licenses?: boolean;
		description?: string | null;
		name: string;
		on_violation_quarantine?: boolean;
		package_query_string?: string | null;
		spdx_identifiers: Array<string>;
	};
	'orgs.licensePolicies.delete': {
		org: string;
		slug_perm: string;
	};
	'orgs.licensePolicies.get': {
		org: string;
		slug_perm: string;
	};
	'orgs.licensePolicies.list': {
		org: string;
		/** A page number within the paginated result set. */
		page?: number;
		/** Number of results to return per page. */
		page_size?: number;
	};
	'orgs.licensePolicies.replace': {
		org: string;
		slug_perm: string;
		allow_unknown_licenses?: boolean;
		description?: string | null;
		name: string;
		on_violation_quarantine?: boolean;
		package_query_string?: string | null;
		spdx_identifiers: Array<string>;
	};
	'orgs.licensePolicies.update': {
		org: string;
		slug_perm: string;
		allow_unknown_licenses?: boolean;
		description?: string | null;
		name?: string;
		on_violation_quarantine?: boolean;
		package_query_string?: string | null;
		spdx_identifiers?: Array<string>;
	};
	'orgs.licensePolicyEvaluations.create': {
		org: string;
		policy_slug_perm: string;
	};
	'orgs.licensePolicyEvaluations.get': {
		org: string;
		policy_slug_perm: string;
		slug_perm: string;
	};
	'orgs.licensePolicyEvaluations.list': {
		org: string;
		policy_slug_perm: string;
		/** A page number within the paginated result set. */
		page?: number;
		/** Number of results to return per page. */
		page_size?: number;
	};
	'orgs.licensePolicyViolations.list': {
		org: string;
		/** The pagination cursor value. */
		cursor?: string;
		/** Number of results to return per page. */
		page_size?: number;
	};
	'orgs.list': {
		/** A page number within the paginated result set. */
		page?: number;
		/** Number of results to return per page. */
		page_size?: number;
		/** A field for sorting objects in ascending or descending order. Use `-` prefix for descending order (e.g., `-name`). Available options: name, created_at, slug. */
		sort?: string;
	};
	'orgs.members.delete': {
		org: string;
		member: string;
	};
	'orgs.members.get': {
		org: string;
		member: string;
	};
	'orgs.members.list': {
		org: string;
		/** A page number within the paginated result set. */
		page?: number;
		/** Number of results to return per page. */
		page_size?: number;
		/** Filter for active/inactive users. */
		is_active?: boolean;
		/** A search term for querying of members within an Organization.Available options are: email, org, user, userslug, inactive, user_name, role */
		query?: string;
		/** A field for sorting objects in ascending or descending order. Use `-` prefix for descending order (e.g., `-user_name`). Available options: user_name, role. */
		sort?: string;
	};
	'orgs.members.refresh': {
		org: string;
		member: string;
	};
	'orgs.members.remove': {
		org: string;
		member: string;
	};
	'orgs.members.update': {
		org: string;
		member: string;
	};
	'orgs.members.updateRole': {
		org: string;
		member: string;
		role?: 'Owner' | 'Manager' | 'Member' | 'Collaborator';
	};
	'orgs.members.updateVisibility': {
		org: string;
		member: string;
		visibility?: 'Public' | 'Private';
	};
	'orgs.oidcDynamicMappings.get': {
		org: string;
		provider_setting: string;
		claim_value: string;
	};
	'orgs.oidcDynamicMappings.list': {
		org: string;
		provider_setting: string;
		/** A page number within the paginated result set. */
		page?: number;
		/** Number of results to return per page. */
		page_size?: number;
	};
	'orgs.oidcProviders.create': {
		org: string;
		/** The set of claims that any received tokens from the provider must contain to authenticate as the configured service account. */
		claims: Record<string, CloudsmithJsonValue>;
		/** The dynamic mappings of `mapping_claim` values to service accounts. Cannot be provided if `service_accounts` is also set. Note: This field and the dynamic mappings feature are still in early access. Breaking changes are possible as we receive feedback on this feature. */
		dynamic_mappings?: Array<CloudsmithDynamicMappingInput>;
		/** Whether the provider settings should be used for incoming OIDC requests. */
		enabled: boolean;
		/** The manually uploaded JWKS, for providers we do not have remote access to. */
		jwks?: Record<string, CloudsmithJsonValue> | null;
		/** The OIDC claim to use for mapping to service accounts in dynamic_mappings. Cannot be provided if `service_accounts` is also set. Note: This field and the dynamic mappings feature are still in early access. Breaking changes are possible as we receive feedback on this feature. */
		mapping_claim?: string | null;
		/** The name of the provider settings are being configured for */
		name: string;
		/** The URL from the provider that serves as the base for the OpenID configuration. For local providers with an uploaded JWKS, this is the expected issuer. For example, if the OpenID configuration is available at https://token.actions.githubusercontent.com/.well-known/openid-configuration, the… */
		provider_url: string;
		/** The service accounts associated with these provider settings. Cannot be provided if `mapping_claim` or `dynamic_mappings` are specified. */
		service_accounts?: Array<string>;
	};
	'orgs.oidcProviders.delete': {
		org: string;
		slug_perm: string;
	};
	'orgs.oidcProviders.get': {
		org: string;
		slug_perm: string;
	};
	'orgs.oidcProviders.list': {
		org: string;
		/** A page number within the paginated result set. */
		page?: number;
		/** Number of results to return per page. */
		page_size?: number;
		/** A search term for querying of OpenID Connect (OIDC) provider settings.Available options are: name, provider_url, service_account */
		query?: string;
		/** A field for sorting objects in ascending or descending order. Use `-` prefix for descending order (e.g., `-name`). Available options: name. */
		sort?: string;
	};
	'orgs.oidcProviders.replace': {
		org: string;
		slug_perm: string;
		/** The set of claims that any received tokens from the provider must contain to authenticate as the configured service account. */
		claims: Record<string, CloudsmithJsonValue>;
		/** The dynamic mappings of `mapping_claim` values to service accounts. Cannot be provided if `service_accounts` is also set. Note: This field and the dynamic mappings feature are still in early access. Breaking changes are possible as we receive feedback on this feature. */
		dynamic_mappings?: Array<CloudsmithDynamicMappingInput>;
		/** Whether the provider settings should be used for incoming OIDC requests. */
		enabled: boolean;
		/** The manually uploaded JWKS, for providers we do not have remote access to. */
		jwks?: Record<string, CloudsmithJsonValue> | null;
		/** The OIDC claim to use for mapping to service accounts in dynamic_mappings. Cannot be provided if `service_accounts` is also set. Note: This field and the dynamic mappings feature are still in early access. Breaking changes are possible as we receive feedback on this feature. */
		mapping_claim?: string | null;
		/** The name of the provider settings are being configured for */
		name: string;
		/** The URL from the provider that serves as the base for the OpenID configuration. For local providers with an uploaded JWKS, this is the expected issuer. For example, if the OpenID configuration is available at https://token.actions.githubusercontent.com/.well-known/openid-configuration, the… */
		provider_url: string;
		/** The service accounts associated with these provider settings. Cannot be provided if `mapping_claim` or `dynamic_mappings` are specified. */
		service_accounts?: Array<string>;
	};
	'orgs.oidcProviders.update': {
		org: string;
		slug_perm: string;
		/** The set of claims that any received tokens from the provider must contain to authenticate as the configured service account. */
		claims?: Record<string, CloudsmithJsonValue>;
		/** The dynamic mappings of `mapping_claim` values to service accounts. Cannot be provided if `service_accounts` is also set. Note: This field and the dynamic mappings feature are still in early access. Breaking changes are possible as we receive feedback on this feature. */
		dynamic_mappings?: Array<CloudsmithDynamicMappingInput>;
		/** Whether the provider settings should be used for incoming OIDC requests. */
		enabled?: boolean;
		/** The manually uploaded JWKS, for providers we do not have remote access to. */
		jwks?: Record<string, CloudsmithJsonValue> | null;
		/** The OIDC claim to use for mapping to service accounts in dynamic_mappings. Cannot be provided if `service_accounts` is also set. Note: This field and the dynamic mappings feature are still in early access. Breaking changes are possible as we receive feedback on this feature. */
		mapping_claim?: string | null;
		/** The name of the provider settings are being configured for */
		name?: string;
		/** The URL from the provider that serves as the base for the OpenID configuration. For local providers with an uploaded JWKS, this is the expected issuer. For example, if the OpenID configuration is available at https://token.actions.githubusercontent.com/.well-known/openid-configuration, the… */
		provider_url?: string;
		/** The service accounts associated with these provider settings. Cannot be provided if `mapping_claim` or `dynamic_mappings` are specified. */
		service_accounts?: Array<string>;
	};
	'orgs.samlAuthentication.get': {
		org: string;
	};
	'orgs.samlAuthentication.update': {
		org: string;
		saml_auth_enabled?: boolean;
		saml_auth_enforced?: boolean;
		/** If configured, SAML metadata will be used as entered instead of retrieved from a remote URL. */
		saml_metadata_inline?: string;
		/** When configured, this inline SAML metadata is used instead of the legacy app SAML configuration when signing into the new Cloudsmith web application. */
		saml_metadata_inline_webapp?: string | null;
		/** If configured, SAML metadata be retrieved from a remote URL. */
		saml_metadata_url?: string | null;
		/** When configured, this SAML metadata URL is used instead of the legacy app SAML configuration when signing into the new Cloudsmith web application. */
		saml_metadata_url_webapp?: string | null;
	};
	'orgs.samlGroupSync.create': {
		org: string;
		idp_key: string;
		idp_value: string;
		organization: string;
		role?: 'Manager' | 'Member';
		team: string;
	};
	'orgs.samlGroupSync.delete': {
		org: string;
		slug_perm: string;
	};
	'orgs.samlGroupSync.disable': {
		org: string;
	};
	'orgs.samlGroupSync.enable': {
		org: string;
	};
	'orgs.samlGroupSync.getStatus': {
		org: string;
	};
	'orgs.samlGroupSync.list': {
		org: string;
		/** A page number within the paginated result set. */
		page?: number;
		/** Number of results to return per page. */
		page_size?: number;
	};
	'orgs.services.create': {
		org: string;
		/** The description of the service */
		description?: string;
		/** The name of the service */
		name: string;
		/** The role of the service. */
		role?: 'Manager' | 'Member';
		teams?: Array<CloudsmithServiceTeamsInput>;
	};
	'orgs.services.delete': {
		org: string;
		service: string;
	};
	'orgs.services.get': {
		org: string;
		service: string;
	};
	'orgs.services.list': {
		org: string;
		/** A page number within the paginated result set. */
		page?: number;
		/** Number of results to return per page. */
		page_size?: number;
		/** A search term for querying of services within an Organization.Available options are: name, role */
		query?: string;
		/** A field for sorting objects in ascending or descending order. Use `-` prefix for descending order (e.g., `-created_at`). Available options: created_at, name, role. */
		sort?: string;
	};
	'orgs.services.refresh': {
		org: string;
		service: string;
	};
	'orgs.services.update': {
		org: string;
		service: string;
		/** The description of the service */
		description?: string;
		/** The name of the service */
		name?: string;
		/** The role of the service. */
		role?: 'Manager' | 'Member';
		teams?: Array<CloudsmithServiceTeamsInput>;
	};
	'orgs.teamMembers.add': {
		org: string;
		team: string;
		/** The team members */
		members: Array<CloudsmithOrganizationTeamServiceMemberInput>;
	};
	'orgs.teamMembers.list': {
		org: string;
		team: string;
		/** Filter accounts by type. Possible values are 'user' and 'service'. If not provided, only users are returned. */
		user_kind?: string;
	};
	'orgs.teamMembers.replace': {
		org: string;
		team: string;
		/** The team members */
		members: Array<CloudsmithOrganizationTeamServiceMemberInput>;
	};
	'orgs.teams.create': {
		org: string;
		/** A detailed description of the team. */
		description?: string | null;
		/** A descriptive name for the team. */
		name: string;
		slug?: string;
		visibility?: 'Visible' | 'Hidden';
	};
	'orgs.teams.delete': {
		org: string;
		team: string;
	};
	'orgs.teams.get': {
		org: string;
		team: string;
	};
	'orgs.teams.list': {
		org: string;
		/** A page number within the paginated result set. */
		page?: number;
		/** Number of results to return per page. */
		page_size?: number;
		/** Filter for teams that you are a member of. */
		for_user?: boolean;
		/** A search term for querying of teams within an Organization.Available options are: name, slug, user, userslug */
		query?: string;
		/** A field for sorting objects in ascending or descending order. Use `-` prefix for descending order (e.g., `-name`). Available options: name, members. */
		sort?: string;
	};
	'orgs.teams.update': {
		org: string;
		team: string;
		/** A detailed description of the team. */
		description?: string | null;
		/** A descriptive name for the team. */
		name?: string;
		slug?: string;
		visibility?: 'Visible' | 'Hidden';
	};
	'orgs.usageLimits.get': {
		org: string;
	};
	'orgs.usageLimits.update': {
		org: string;
		allow_open_source_overage?: boolean;
		bandwidth_overage_limit?: number | null;
		storage_overage_limit?: number | null;
	};
	'orgs.vulnerabilityPolicies.create': {
		org: string;
		/** Denotes whether vulnerabilities detected by a security scan with an unknown severity are permitted by this policy. */
		allow_unknown_severity?: boolean;
		description?: string | null;
		min_severity?: 'Low' | 'Medium' | 'High' | 'Critical';
		name: string;
		on_violation_quarantine?: boolean;
		package_query_string?: string | null;
	};
	'orgs.vulnerabilityPolicies.delete': {
		org: string;
		slug_perm: string;
	};
	'orgs.vulnerabilityPolicies.get': {
		org: string;
		slug_perm: string;
	};
	'orgs.vulnerabilityPolicies.list': {
		org: string;
		/** A page number within the paginated result set. */
		page?: number;
		/** Number of results to return per page. */
		page_size?: number;
	};
	'orgs.vulnerabilityPolicies.replace': {
		org: string;
		slug_perm: string;
		/** Denotes whether vulnerabilities detected by a security scan with an unknown severity are permitted by this policy. */
		allow_unknown_severity?: boolean;
		description?: string | null;
		min_severity?: 'Low' | 'Medium' | 'High' | 'Critical';
		name: string;
		on_violation_quarantine?: boolean;
		package_query_string?: string | null;
	};
	'orgs.vulnerabilityPolicies.update': {
		org: string;
		slug_perm: string;
		/** Denotes whether vulnerabilities detected by a security scan with an unknown severity are permitted by this policy. */
		allow_unknown_severity?: boolean;
		description?: string | null;
		min_severity?: 'Low' | 'Medium' | 'High' | 'Critical';
		name?: string;
		on_violation_quarantine?: boolean;
		package_query_string?: string | null;
	};
	'orgs.vulnerabilityPolicyEvaluations.create': {
		org: string;
		policy_slug_perm: string;
	};
	'orgs.vulnerabilityPolicyEvaluations.get': {
		org: string;
		policy_slug_perm: string;
		slug_perm: string;
	};
	'orgs.vulnerabilityPolicyEvaluations.list': {
		org: string;
		policy_slug_perm: string;
		/** A page number within the paginated result set. */
		page?: number;
		/** Number of results to return per page. */
		page_size?: number;
	};
	'orgs.vulnerabilityPolicyViolations.list': {
		org: string;
		/** The pagination cursor value. */
		cursor?: string;
		/** Number of results to return per page. */
		page_size?: number;
	};
	'packageMetadata.create': {
		/** The `slug_perm` of the package. */
		package_slug_perm: string;
		/** The metadata payload as a JSON object. */
		content: Record<string, CloudsmithJsonValue>;
		/** The content type describing the structure of the metadata payload. */
		content_type: string;
		/** The identifier for the source of this metadata, for example 'upstream:npmjs'. */
		source_identity: string;
	};
	'packageMetadata.delete': {
		/** The `slug_perm` of the package. */
		package_slug_perm: string;
		/** The `slug_perm` of the metadata entry. */
		slug_perm: string;
	};
	'packageMetadata.get': {
		/** The `slug_perm` of the package. */
		package_slug_perm: string;
		/** The `slug_perm` of the metadata entry. */
		slug_perm: string;
	};
	'packageMetadata.list': {
		/** Filter results by metadata classification. * `UNKNOWN` - Unknown * `INTRINSIC` - Intrinsic * `SECURITY` - Security * `PROVENANCE` - Provenance * `SBOM` - SBOM * `GENERIC` - Generic */
		classification?:
			| 'UNKNOWN'
			| 'INTRINSIC'
			| 'SECURITY'
			| 'PROVENANCE'
			| 'SBOM'
			| 'GENERIC';
		/** The `slug_perm` of the package. */
		package_slug_perm: string;
		/** A page number within the paginated result set. */
		page?: number;
		/** Number of results to return per page. */
		page_size?: number;
		/** Filter results by metadata source kind. * `UNKNOWN` - Unknown * `SYSTEM` - System * `UPSTREAM` - Upstream * `CUSTOM` - Custom * `THIRD_PARTY` - Third Party */
		source_kind?: 'UNKNOWN' | 'SYSTEM' | 'UPSTREAM' | 'CUSTOM' | 'THIRD_PARTY';
	};
	'packageMetadata.update': {
		/** The `slug_perm` of the package. */
		package_slug_perm: string;
		/** The `slug_perm` of the metadata entry. */
		slug_perm: string;
		/** The metadata payload as a JSON object. */
		content?: Record<string, CloudsmithJsonValue>;
		/** The content type describing the structure of the metadata payload. */
		content_type?: string;
		/** The identifier for the source of this metadata, for example 'upstream:npmjs'. */
		source_identity?: string;
	};
	'packageMetadata.validate': {
		/** The metadata payload as a JSON object. */
		content: Record<string, CloudsmithJsonValue>;
		/** The content type describing the structure of the metadata payload. */
		content_type: string;
	};
	'packages.bulkAction': {
		owner: string;
		/** The action to perform on the packages. */
		action:
			| 'Delete'
			| 'Resync'
			| 'Quarantine'
			| 'Unquarantine'
			| 'Move'
			| 'Copy'
			| 'Rescan';
		/** A list of package identifiers to apply the action to. */
		identifiers: Array<string>;
		/** The repository name to filter packages to. If not provided, the action will be performed across all accessible repositories in the workspace. */
		repository?: string;
		/** The slug of the target repository */
		target_repository?: string;
	};
	'packages.copy': {
		owner: string;
		repo: string;
		identifier: string;
		/** The name of the destination repository without the namespace. */
		destination: string;
		/** The release notes for this package (if any). */
		release_notes?: string | null;
		/** If true, the package will overwrite any others with the same attributes (e.g. same version); otherwise, it will be flagged as a duplicate. */
		republish?: boolean;
	};
	'packages.delete': {
		owner: string;
		repo: string;
		identifier: string;
	};
	'packages.get': {
		owner: string;
		repo: string;
		identifier: string;
		/** If true, include packages from active connected target repositories in addition to packages from this repository. Has no effect if the repository has no active connections. Defaults to false. Note: download-related URLs on returned packages (e.g. cdn_url, signature_url) are rewritten to point at… */
		include_connected_repositories?: boolean;
	};
	'packages.getStatus': {
		owner: string;
		repo: string;
		identifier: string;
		/** If true, include packages from active connected target repositories in addition to packages from this repository. Has no effect if the repository has no active connections. Defaults to false. Note: download-related URLs on returned packages (e.g. cdn_url, signature_url) are rewritten to point at… */
		include_connected_repositories?: boolean;
	};
	'packages.getVulnerabilityCounts': {
		package_slug_perm: string;
		/** When true (default), only primary vulnerability records are returned, excluding records that describe the same flaw. When false, all matched records are returned including duplicates. */
		primary_records?: boolean;
	};
	'packages.groups.list': {
		owner: string;
		repo: string;
		/** A page number within the paginated result set. */
		page?: number;
		/** Number of results to return per page. */
		page_size?: number;
		/** A field to group packages by. Available options: name, backend_kind. */
		group_by?: string;
		/** Whether to hide packages which are subcomponents of another package in the results */
		hide_subcomponents?: boolean;
		/** If true, include packages from active connected target repositories in addition to packages from this repository. Has no effect if the repository has no active connections. Defaults to false. */
		include_connected_repositories?: boolean;
		/** A search term for querying names, filenames, versions, distributions, architectures, formats, or statuses of packages. */
		query?: string;
		/** A field for sorting objects in ascending or descending order. Use `-` prefix for descending order (e.g., `-name`). Available options: name, count, num_downloads, size, last_push, backend_kind. */
		sort?: string;
	};
	'packages.list': {
		owner: string;
		repo: string;
		/** A page number within the paginated result set. */
		page?: number;
		/** Number of results to return per page. */
		page_size?: number;
		/** If true, include packages from active connected target repositories in addition to packages from this repository. Has no effect if the repository has no active connections. Defaults to false. Note: download-related URLs on returned packages (e.g. cdn_url, signature_url) are rewritten to point at… */
		include_connected_repositories?: boolean;
		/** A search term for querying names, filenames, versions, distributions, architectures, formats, statuses or display sources (display_source:upstream, display_source:manual_upload, display_source:connected_repository) of packages. */
		query?: string;
		/** A field for sorting objects in ascending or descending order. */
		sort?: string;
	};
	'packages.listDependencies': {
		owner: string;
		repo: string;
		identifier: string;
		/** If true, include packages from active connected target repositories in addition to packages from this repository. Has no effect if the repository has no active connections. Defaults to false. Note: download-related URLs on returned packages (e.g. cdn_url, signature_url) are rewritten to point at… */
		include_connected_repositories?: boolean;
	};
	'packages.listVulnerabilities': {
		/** Maximum CVSS score (inclusive). Filters vulnerabilities whose best classified severity has a numerical score <= this value. Use with cvss_min for range filtering. */
		cvss_max?: number;
		/** Minimum CVSS score (inclusive). Filters vulnerabilities whose best classified severity has a numerical score >= this value. Use with cvss_max for range filtering. */
		cvss_min?: number;
		/** Filter by malware classification (MAL- prefix or CWE-506). When true, only malware entries are returned; when false, malware entries are excluded. */
		is_malware?: boolean | null;
		package_slug_perm: string;
		/** A page number within the paginated result set. */
		page?: number;
		/** Number of results to return per page. */
		page_size?: number;
		/** When true (default), only primary vulnerability records are returned, excluding records that describe the same flaw. When false, all matched records are returned including duplicates. */
		primary_records?: boolean;
		/** Field to sort by. Prepend `-` for descending order. `severity` sorts by threat level, then CVSS score; within each threat level, vulnerabilities without a CVSS score come last when descending and first when ascending. `epss` sorts by the EPSS score of the vulnerability's CVE (`cve_id`);… */
		sort?: '-epss' | '-severity' | 'epss' | 'severity';
		/** Filter by threat level. Matches the single best classified severity. Accepts normalized threat levels (critical, high, medium, low, unknown, malware) and vendor aliases (important, moderate, negligible, none, unimportant). * `critical` - critical * `high` - high * `important` - important * `low`… */
		threat_level?:
			| 'critical'
			| 'high'
			| 'important'
			| 'low'
			| 'malware'
			| 'medium'
			| 'moderate'
			| 'negligible'
			| 'none'
			| 'unimportant'
			| 'unknown';
		/** Filter by OSV vulnerability identifier (e.g., CVE-2024-1234 or GHSA-xxxx). Matching is exact and case-sensitive, and also checks the aliases and upstream identifiers of each advisory. */
		vulnerability_id?: string;
	};
	'packages.move': {
		owner: string;
		repo: string;
		identifier: string;
		/** The name of the destination repository without the namespace. */
		destination: string;
		/** The release notes for this package (if any). */
		release_notes?: string | null;
	};
	'packages.quarantine': {
		owner: string;
		repo: string;
		identifier: string;
		/** If true, the package is released from quarantine. */
		release?: boolean;
		/** The release notes for this package (if any). */
		release_notes?: string | null;
		/** If true, the package is released from quarantine. Note: This field is deprecated, please use 'release' instead. */
		restore?: boolean;
	};
	'packages.resync': {
		owner: string;
		repo: string;
		identifier: string;
	};
	'packages.tag': {
		owner: string;
		repo: string;
		identifier: string;
		action?: 'Add' | 'Clear' | 'Replace' | 'Remove' | null;
		/** If true, created tags will be immutable. An immutable flag is a tag that cannot be removed from a package. */
		is_immutable?: boolean;
		/** The release notes for this package (if any). */
		release_notes?: string | null;
		/** A list of tags to apply the action to. Not required for clears. */
		tags?: Array<string> | null;
	};
	'packages.updateLicense': {
		owner: string;
		repo: string;
		identifier: string;
		action?: 'Update' | null;
		license_notes?: string | null;
		license_override?: 'None' | 'Ignored' | 'Purchased' | null;
		license_url?: string | null;
		spdx_license: string;
	};
	'packages.upload.alpine': {
		owner: string;
		repo: string;
		/** The distribution to store the package for. */
		distribution: string;
		/** The primary file for the package. */
		package_file: string;
		/** The release notes for this package (if any). */
		release_notes?: string | null;
		/** If true, the uploaded package will overwrite any others with the same attributes (e.g. same version); otherwise, it will be flagged as a duplicate. */
		republish?: boolean;
		/** A comma-separated values list of tags to add to the package. */
		tags?: string | null;
	};
	'packages.upload.cargo': {
		owner: string;
		repo: string;
		/** The primary file for the package. */
		package_file: string;
		/** The release notes for this package (if any). */
		release_notes?: string | null;
		/** If true, the uploaded package will overwrite any others with the same attributes (e.g. same version); otherwise, it will be flagged as a duplicate. */
		republish?: boolean;
		/** A comma-separated values list of tags to add to the package. */
		tags?: string | null;
	};
	'packages.upload.cocoapods': {
		owner: string;
		repo: string;
		/** The primary file for the package. */
		package_file: string;
		/** The release notes for this package (if any). */
		release_notes?: string | null;
		/** If true, the uploaded package will overwrite any others with the same attributes (e.g. same version); otherwise, it will be flagged as a duplicate. */
		republish?: boolean;
		/** A comma-separated values list of tags to add to the package. */
		tags?: string | null;
	};
	'packages.upload.composer': {
		owner: string;
		repo: string;
		/** The primary file for the package. */
		package_file: string;
		/** The release notes for this package (if any). */
		release_notes?: string | null;
		/** If true, the uploaded package will overwrite any others with the same attributes (e.g. same version); otherwise, it will be flagged as a duplicate. */
		republish?: boolean;
		/** A comma-separated values list of tags to add to the package. */
		tags?: string | null;
		/** The raw version for this package. */
		version?: string | null;
	};
	'packages.upload.conan': {
		owner: string;
		repo: string;
		/** Conan channel. */
		conan_channel?: string | null;
		/** Conan prefix (User). */
		conan_prefix?: string | null;
		/** The info file is an python file containing the package metadata. */
		info_file: string;
		/** The info file is an python file containing the package metadata. */
		manifest_file: string;
		/** The conan file is an python file containing the package metadata. */
		metadata_file: string;
		/** The name of this package. */
		name?: string | null;
		/** The primary file for the package. */
		package_file: string;
		/** The release notes for this package (if any). */
		release_notes?: string | null;
		/** If true, the uploaded package will overwrite any others with the same attributes (e.g. same version); otherwise, it will be flagged as a duplicate. */
		republish?: boolean;
		/** A comma-separated values list of tags to add to the package. */
		tags?: string | null;
		/** The raw version for this package. */
		version?: string | null;
	};
	'packages.upload.conda': {
		owner: string;
		repo: string;
		/** The primary file for the package. */
		package_file: string;
		/** The release notes for this package (if any). */
		release_notes?: string | null;
		/** If true, the uploaded package will overwrite any others with the same attributes (e.g. same version); otherwise, it will be flagged as a duplicate. */
		republish?: boolean;
		/** A comma-separated values list of tags to add to the package. */
		tags?: string | null;
	};
	'packages.upload.cran': {
		owner: string;
		repo: string;
		/** Binary package uploads for macOS should specify the architecture they were built for. */
		architecture?: string;
		/** The primary file for the package. */
		package_file: string;
		/** Binary package uploads should specify the version of R they were built for. */
		r_version?: string | null;
		/** The release notes for this package (if any). */
		release_notes?: string | null;
		/** If true, the uploaded package will overwrite any others with the same attributes (e.g. same version); otherwise, it will be flagged as a duplicate. */
		republish?: boolean;
		/** A comma-separated values list of tags to add to the package. */
		tags?: string | null;
	};
	'packages.upload.dart': {
		owner: string;
		repo: string;
		/** The primary file for the package. */
		package_file: string;
		/** The release notes for this package (if any). */
		release_notes?: string | null;
		/** If true, the uploaded package will overwrite any others with the same attributes (e.g. same version); otherwise, it will be flagged as a duplicate. */
		republish?: boolean;
		/** A comma-separated values list of tags to add to the package. */
		tags?: string | null;
	};
	'packages.upload.deb': {
		owner: string;
		repo: string;
		/** The changes archive containing the changes made to the source and debian packaging files */
		changes_file?: string | null;
		/** The component (channel) for the package (e.g. 'main', 'unstable', etc.) */
		component?: string;
		/** The distribution to store the package for. */
		distribution: string;
		/** The primary file for the package. */
		package_file: string;
		/** The release notes for this package (if any). */
		release_notes?: string | null;
		/** If true, the uploaded package will overwrite any others with the same attributes (e.g. same version); otherwise, it will be flagged as a duplicate. */
		republish?: boolean;
		/** The sources archive containing the source code for the binary */
		sources_file?: string | null;
		/** A comma-separated values list of tags to add to the package. */
		tags?: string | null;
	};
	'packages.upload.docker': {
		owner: string;
		repo: string;
		/** The primary file for the package. */
		package_file: string;
		/** The release notes for this package (if any). */
		release_notes?: string | null;
		/** If true, the uploaded package will overwrite any others with the same attributes (e.g. same version); otherwise, it will be flagged as a duplicate. */
		republish?: boolean;
		/** A comma-separated values list of tags to add to the package. */
		tags?: string | null;
	};
	'packages.upload.generic': {
		owner: string;
		repo: string;
		/** The full filepath of the package including filename. */
		filepath: string;
		/** The name of this package. */
		name?: string | null;
		/** The primary file for the package. */
		package_file: string;
		/** The release notes for this package (if any). */
		release_notes?: string | null;
		/** If true, the uploaded package will overwrite any others with the same attributes (e.g. same version); otherwise, it will be flagged as a duplicate. */
		republish?: boolean;
		/** A comma-separated values list of tags to add to the package. */
		tags?: string | null;
		/** The raw version for this package. */
		version?: string | null;
	};
	'packages.upload.go': {
		owner: string;
		repo: string;
		/** The primary file for the package. */
		package_file: string;
		/** The release notes for this package (if any). */
		release_notes?: string | null;
		/** If true, the uploaded package will overwrite any others with the same attributes (e.g. same version); otherwise, it will be flagged as a duplicate. */
		republish?: boolean;
		/** A comma-separated values list of tags to add to the package. */
		tags?: string | null;
	};
	'packages.upload.helm': {
		owner: string;
		repo: string;
		/** The primary file for the package. */
		package_file: string;
		/** The provenance file containing the signature for the chart. If one is not provided, it will be generated automatically. */
		provenance_file?: string | null;
		/** The release notes for this package (if any). */
		release_notes?: string | null;
		/** If true, the uploaded package will overwrite any others with the same attributes (e.g. same version); otherwise, it will be flagged as a duplicate. */
		republish?: boolean;
		/** A comma-separated values list of tags to add to the package. */
		tags?: string | null;
	};
	'packages.upload.hex': {
		owner: string;
		repo: string;
		/** The primary file for the package. */
		package_file: string;
		/** The release notes for this package (if any). */
		release_notes?: string | null;
		/** If true, the uploaded package will overwrite any others with the same attributes (e.g. same version); otherwise, it will be flagged as a duplicate. */
		republish?: boolean;
		/** A comma-separated values list of tags to add to the package. */
		tags?: string | null;
	};
	'packages.upload.huggingface': {
		owner: string;
		repo: string;
		/** The primary file for the package. */
		package_file: string;
		/** The release notes for this package (if any). */
		release_notes?: string | null;
		/** If true, the uploaded package will overwrite any others with the same attributes (e.g. same version); otherwise, it will be flagged as a duplicate. */
		republish?: boolean;
		/** A comma-separated values list of tags to add to the package. */
		tags?: string | null;
	};
	'packages.upload.luarocks': {
		owner: string;
		repo: string;
		/** The primary file for the package. */
		package_file: string;
		/** The release notes for this package (if any). */
		release_notes?: string | null;
		/** If true, the uploaded package will overwrite any others with the same attributes (e.g. same version); otherwise, it will be flagged as a duplicate. */
		republish?: boolean;
		/** A comma-separated values list of tags to add to the package. */
		tags?: string | null;
	};
	'packages.upload.maven': {
		owner: string;
		repo: string;
		/** The ID of the artifact. */
		artifact_id?: string | null;
		/** Extra files to include in the package. This can be a single file or multiple files. */
		extra_files?: Array<string> | null;
		/** Artifact's group ID. */
		group_id?: string | null;
		/** The ivy file is an XML file describing the dependencies of the project. */
		ivy_file?: string | null;
		/** Adds bundled Java documentation to the Maven package */
		javadoc_file?: string | null;
		/** The primary file for the package. */
		package_file: string;
		/** Artifact's Maven packaging type. */
		packaging?: string | null;
		/** The POM file is an XML file containing the Maven coordinates. */
		pom_file?: string | null;
		/** The release notes for this package (if any). */
		release_notes?: string | null;
		/** If true, the uploaded package will overwrite any others with the same attributes (e.g. same version); otherwise, it will be flagged as a duplicate. */
		republish?: boolean;
		sbt_version?: string | null;
		scala_version?: string | null;
		/** Adds bundled Java source code to the Maven package. */
		sources_file?: string | null;
		/** A comma-separated values list of tags to add to the package. */
		tags?: string | null;
		/** Adds bundled Java tests to the Maven package. */
		tests_file?: string | null;
		/** The raw version for this package. */
		version?: string | null;
	};
	'packages.upload.mcp': {
		owner: string;
		repo: string;
		/** The primary file for the package. */
		package_file: string;
		/** The release notes for this package (if any). */
		release_notes?: string | null;
		/** If true, the uploaded package will overwrite any others with the same attributes (e.g. same version); otherwise, it will be flagged as a duplicate. */
		republish?: boolean;
		/** A comma-separated values list of tags to add to the package. */
		tags?: string | null;
		/** The raw version for this package. */
		version?: string | null;
	};
	'packages.upload.nix': {
		owner: string;
		repo: string;
		/** The narinfo sidecar metadata file (<storeHash>.narinfo). Optional — the package can be completed later by publishing the matching narinfo via the native HTTP PUT path. */
		narinfo_file?: string | null;
		/** The primary file for the package. */
		package_file: string;
		/** The release notes for this package (if any). */
		release_notes?: string | null;
		/** If true, the uploaded package will overwrite any others with the same attributes (e.g. same version); otherwise, it will be flagged as a duplicate. */
		republish?: boolean;
		/** A comma-separated values list of tags to add to the package. */
		tags?: string | null;
		/** The raw version for this package. */
		version?: string | null;
	};
	'packages.upload.npm': {
		owner: string;
		repo: string;
		/** The default npm dist-tag for this package/version - This will replace any other package/version if they are using the same tag. */
		npm_dist_tag?: string | null;
		/** The primary file for the package. */
		package_file: string;
		/** The release notes for this package (if any). */
		release_notes?: string | null;
		/** If true, the uploaded package will overwrite any others with the same attributes (e.g. same version); otherwise, it will be flagged as a duplicate. */
		republish?: boolean;
		/** A comma-separated values list of tags to add to the package. */
		tags?: string | null;
	};
	'packages.upload.nuget': {
		owner: string;
		repo: string;
		/** The primary file for the package. */
		package_file: string;
		/** The release notes for this package (if any). */
		release_notes?: string | null;
		/** If true, the uploaded package will overwrite any others with the same attributes (e.g. same version); otherwise, it will be flagged as a duplicate. */
		republish?: boolean;
		/** Uploads a symbols file as a separate package */
		symbols_file?: string | null;
		/** A comma-separated values list of tags to add to the package. */
		tags?: string | null;
	};
	'packages.upload.p2': {
		owner: string;
		repo: string;
		/** The primary file for the package. */
		package_file: string;
		/** The release notes for this package (if any). */
		release_notes?: string | null;
		/** If true, the uploaded package will overwrite any others with the same attributes (e.g. same version); otherwise, it will be flagged as a duplicate. */
		republish?: boolean;
		/** A comma-separated values list of tags to add to the package. */
		tags?: string | null;
	};
	'packages.upload.python': {
		owner: string;
		repo: string;
		/** The primary file for the package. */
		package_file: string;
		/** The release notes for this package (if any). */
		release_notes?: string | null;
		/** If true, the uploaded package will overwrite any others with the same attributes (e.g. same version); otherwise, it will be flagged as a duplicate. */
		republish?: boolean;
		/** A comma-separated values list of tags to add to the package. */
		tags?: string | null;
	};
	'packages.upload.raw': {
		owner: string;
		repo: string;
		/** A custom content/media (also known as MIME) type to be sent when downloading this file. By default Cloudsmith will attempt to detect the type, but if you need to override it, you can specify it here. */
		content_type?: string | null;
		/** A textual description of this package. */
		description?: string | null;
		/** The name of this package. */
		name?: string | null;
		/** The primary file for the package. */
		package_file: string;
		/** The release notes for this package (if any). */
		release_notes?: string | null;
		/** If true, the uploaded package will overwrite any others with the same attributes (e.g. same version); otherwise, it will be flagged as a duplicate. */
		republish?: boolean;
		/** A one-liner synopsis of this package. */
		summary?: string | null;
		/** A comma-separated values list of tags to add to the package. */
		tags?: string | null;
		/** The raw version for this package. */
		version?: string | null;
	};
	'packages.upload.rpm': {
		owner: string;
		repo: string;
		/** The distribution to store the package for. */
		distribution: string;
		/** The primary file for the package. */
		package_file: string;
		/** The release notes for this package (if any). */
		release_notes?: string | null;
		/** If true, the uploaded package will overwrite any others with the same attributes (e.g. same version); otherwise, it will be flagged as a duplicate. */
		republish?: boolean;
		/** A comma-separated values list of tags to add to the package. */
		tags?: string | null;
	};
	'packages.upload.ruby': {
		owner: string;
		repo: string;
		/** The primary file for the package. */
		package_file: string;
		/** The release notes for this package (if any). */
		release_notes?: string | null;
		/** If true, the uploaded package will overwrite any others with the same attributes (e.g. same version); otherwise, it will be flagged as a duplicate. */
		republish?: boolean;
		/** A comma-separated values list of tags to add to the package. */
		tags?: string | null;
	};
	'packages.upload.skills': {
		owner: string;
		repo: string;
		changelog?: string | null;
		name: string;
		/** The primary file for the package. */
		package_file: string;
		/** The release notes for this package (if any). */
		release_notes?: string | null;
		/** If true, the uploaded package will overwrite any others with the same attributes (e.g. same version); otherwise, it will be flagged as a duplicate. */
		republish?: boolean;
		/** A comma-separated values list of tags to add to the package. */
		tags?: string | null;
		version: string;
	};
	'packages.upload.swift': {
		owner: string;
		repo: string;
		/** The name of the author of the package. */
		author_name?: string;
		/** The organization of the author. */
		author_org?: string;
		/** The license URL of this package. */
		license_url?: string | null;
		/** The name of this package. */
		name: string;
		/** The primary file for the package. */
		package_file: string;
		/** The URL of the readme for the package. */
		readme_url?: string;
		/** The release notes for this package (if any). */
		release_notes?: string | null;
		/** The URL of the SCM repository for the package. */
		repository_url?: string;
		/** If true, the uploaded package will overwrite any others with the same attributes (e.g. same version); otherwise, it will be flagged as a duplicate. */
		republish?: boolean;
		/** A scope provides a namespace for related packages within the package registry. */
		scope: string;
		/** A comma-separated values list of tags to add to the package. */
		tags?: string | null;
		/** The raw version for this package. */
		version: string;
	};
	'packages.upload.terraform': {
		owner: string;
		repo: string;
		/** The primary file for the package. */
		package_file: string;
		/** The release notes for this package (if any). */
		release_notes?: string | null;
		/** If true, the uploaded package will overwrite any others with the same attributes (e.g. same version); otherwise, it will be flagged as a duplicate. */
		republish?: boolean;
		/** A comma-separated values list of tags to add to the package. */
		tags?: string | null;
	};
	'packages.upload.vagrant': {
		owner: string;
		repo: string;
		/** The name of this package. */
		name: string;
		/** The primary file for the package. */
		package_file: string;
		/** The virtual machine provider for the box. */
		provider: string;
		/** The release notes for this package (if any). */
		release_notes?: string | null;
		/** If true, the uploaded package will overwrite any others with the same attributes (e.g. same version); otherwise, it will be flagged as a duplicate. */
		republish?: boolean;
		/** A comma-separated values list of tags to add to the package. */
		tags?: string | null;
		/** The raw version for this package. */
		version: string;
	};
	'packages.validateUpload.alpine': {
		owner: string;
		repo: string;
		/** The distribution to store the package for. */
		distribution: string;
		/** The primary file for the package. */
		package_file: string;
		/** The release notes for this package (if any). */
		release_notes?: string | null;
		/** If true, the uploaded package will overwrite any others with the same attributes (e.g. same version); otherwise, it will be flagged as a duplicate. */
		republish?: boolean;
		/** A comma-separated values list of tags to add to the package. */
		tags?: string | null;
	};
	'packages.validateUpload.cargo': {
		owner: string;
		repo: string;
		/** The primary file for the package. */
		package_file: string;
		/** The release notes for this package (if any). */
		release_notes?: string | null;
		/** If true, the uploaded package will overwrite any others with the same attributes (e.g. same version); otherwise, it will be flagged as a duplicate. */
		republish?: boolean;
		/** A comma-separated values list of tags to add to the package. */
		tags?: string | null;
	};
	'packages.validateUpload.cocoapods': {
		owner: string;
		repo: string;
		/** The primary file for the package. */
		package_file: string;
		/** The release notes for this package (if any). */
		release_notes?: string | null;
		/** If true, the uploaded package will overwrite any others with the same attributes (e.g. same version); otherwise, it will be flagged as a duplicate. */
		republish?: boolean;
		/** A comma-separated values list of tags to add to the package. */
		tags?: string | null;
	};
	'packages.validateUpload.composer': {
		owner: string;
		repo: string;
		/** The primary file for the package. */
		package_file: string;
		/** The release notes for this package (if any). */
		release_notes?: string | null;
		/** If true, the uploaded package will overwrite any others with the same attributes (e.g. same version); otherwise, it will be flagged as a duplicate. */
		republish?: boolean;
		/** A comma-separated values list of tags to add to the package. */
		tags?: string | null;
		/** The raw version for this package. */
		version?: string | null;
	};
	'packages.validateUpload.conan': {
		owner: string;
		repo: string;
		/** Conan channel. */
		conan_channel?: string | null;
		/** Conan prefix (User). */
		conan_prefix?: string | null;
		/** The info file is an python file containing the package metadata. */
		info_file: string;
		/** The info file is an python file containing the package metadata. */
		manifest_file: string;
		/** The conan file is an python file containing the package metadata. */
		metadata_file: string;
		/** The name of this package. */
		name?: string | null;
		/** The primary file for the package. */
		package_file: string;
		/** The release notes for this package (if any). */
		release_notes?: string | null;
		/** If true, the uploaded package will overwrite any others with the same attributes (e.g. same version); otherwise, it will be flagged as a duplicate. */
		republish?: boolean;
		/** A comma-separated values list of tags to add to the package. */
		tags?: string | null;
		/** The raw version for this package. */
		version?: string | null;
	};
	'packages.validateUpload.conda': {
		owner: string;
		repo: string;
		/** The primary file for the package. */
		package_file: string;
		/** The release notes for this package (if any). */
		release_notes?: string | null;
		/** If true, the uploaded package will overwrite any others with the same attributes (e.g. same version); otherwise, it will be flagged as a duplicate. */
		republish?: boolean;
		/** A comma-separated values list of tags to add to the package. */
		tags?: string | null;
	};
	'packages.validateUpload.cran': {
		owner: string;
		repo: string;
		/** Binary package uploads for macOS should specify the architecture they were built for. */
		architecture?: string;
		/** The primary file for the package. */
		package_file: string;
		/** Binary package uploads should specify the version of R they were built for. */
		r_version?: string | null;
		/** The release notes for this package (if any). */
		release_notes?: string | null;
		/** If true, the uploaded package will overwrite any others with the same attributes (e.g. same version); otherwise, it will be flagged as a duplicate. */
		republish?: boolean;
		/** A comma-separated values list of tags to add to the package. */
		tags?: string | null;
	};
	'packages.validateUpload.dart': {
		owner: string;
		repo: string;
		/** The primary file for the package. */
		package_file: string;
		/** The release notes for this package (if any). */
		release_notes?: string | null;
		/** If true, the uploaded package will overwrite any others with the same attributes (e.g. same version); otherwise, it will be flagged as a duplicate. */
		republish?: boolean;
		/** A comma-separated values list of tags to add to the package. */
		tags?: string | null;
	};
	'packages.validateUpload.deb': {
		owner: string;
		repo: string;
		/** The changes archive containing the changes made to the source and debian packaging files */
		changes_file?: string | null;
		/** The component (channel) for the package (e.g. 'main', 'unstable', etc.) */
		component?: string;
		/** The distribution to store the package for. */
		distribution: string;
		/** The primary file for the package. */
		package_file: string;
		/** The release notes for this package (if any). */
		release_notes?: string | null;
		/** If true, the uploaded package will overwrite any others with the same attributes (e.g. same version); otherwise, it will be flagged as a duplicate. */
		republish?: boolean;
		/** The sources archive containing the source code for the binary */
		sources_file?: string | null;
		/** A comma-separated values list of tags to add to the package. */
		tags?: string | null;
	};
	'packages.validateUpload.docker': {
		owner: string;
		repo: string;
		/** The primary file for the package. */
		package_file: string;
		/** The release notes for this package (if any). */
		release_notes?: string | null;
		/** If true, the uploaded package will overwrite any others with the same attributes (e.g. same version); otherwise, it will be flagged as a duplicate. */
		republish?: boolean;
		/** A comma-separated values list of tags to add to the package. */
		tags?: string | null;
	};
	'packages.validateUpload.generic': {
		owner: string;
		repo: string;
		/** The full filepath of the package including filename. */
		filepath: string;
		/** The name of this package. */
		name?: string | null;
		/** The primary file for the package. */
		package_file: string;
		/** The release notes for this package (if any). */
		release_notes?: string | null;
		/** If true, the uploaded package will overwrite any others with the same attributes (e.g. same version); otherwise, it will be flagged as a duplicate. */
		republish?: boolean;
		/** A comma-separated values list of tags to add to the package. */
		tags?: string | null;
		/** The raw version for this package. */
		version?: string | null;
	};
	'packages.validateUpload.go': {
		owner: string;
		repo: string;
		/** The primary file for the package. */
		package_file: string;
		/** The release notes for this package (if any). */
		release_notes?: string | null;
		/** If true, the uploaded package will overwrite any others with the same attributes (e.g. same version); otherwise, it will be flagged as a duplicate. */
		republish?: boolean;
		/** A comma-separated values list of tags to add to the package. */
		tags?: string | null;
	};
	'packages.validateUpload.helm': {
		owner: string;
		repo: string;
		/** The primary file for the package. */
		package_file: string;
		/** The provenance file containing the signature for the chart. If one is not provided, it will be generated automatically. */
		provenance_file?: string | null;
		/** The release notes for this package (if any). */
		release_notes?: string | null;
		/** If true, the uploaded package will overwrite any others with the same attributes (e.g. same version); otherwise, it will be flagged as a duplicate. */
		republish?: boolean;
		/** A comma-separated values list of tags to add to the package. */
		tags?: string | null;
	};
	'packages.validateUpload.hex': {
		owner: string;
		repo: string;
		/** The primary file for the package. */
		package_file: string;
		/** The release notes for this package (if any). */
		release_notes?: string | null;
		/** If true, the uploaded package will overwrite any others with the same attributes (e.g. same version); otherwise, it will be flagged as a duplicate. */
		republish?: boolean;
		/** A comma-separated values list of tags to add to the package. */
		tags?: string | null;
	};
	'packages.validateUpload.huggingface': {
		owner: string;
		repo: string;
		/** The primary file for the package. */
		package_file: string;
		/** The release notes for this package (if any). */
		release_notes?: string | null;
		/** If true, the uploaded package will overwrite any others with the same attributes (e.g. same version); otherwise, it will be flagged as a duplicate. */
		republish?: boolean;
		/** A comma-separated values list of tags to add to the package. */
		tags?: string | null;
	};
	'packages.validateUpload.luarocks': {
		owner: string;
		repo: string;
		/** The primary file for the package. */
		package_file: string;
		/** The release notes for this package (if any). */
		release_notes?: string | null;
		/** If true, the uploaded package will overwrite any others with the same attributes (e.g. same version); otherwise, it will be flagged as a duplicate. */
		republish?: boolean;
		/** A comma-separated values list of tags to add to the package. */
		tags?: string | null;
	};
	'packages.validateUpload.maven': {
		owner: string;
		repo: string;
		/** The ID of the artifact. */
		artifact_id?: string | null;
		/** Extra files to include in the package. This can be a single file or multiple files. */
		extra_files?: Array<string> | null;
		/** Artifact's group ID. */
		group_id?: string | null;
		/** The ivy file is an XML file describing the dependencies of the project. */
		ivy_file?: string | null;
		/** Adds bundled Java documentation to the Maven package */
		javadoc_file?: string | null;
		/** The primary file for the package. */
		package_file: string;
		/** Artifact's Maven packaging type. */
		packaging?: string | null;
		/** The POM file is an XML file containing the Maven coordinates. */
		pom_file?: string | null;
		/** The release notes for this package (if any). */
		release_notes?: string | null;
		/** If true, the uploaded package will overwrite any others with the same attributes (e.g. same version); otherwise, it will be flagged as a duplicate. */
		republish?: boolean;
		sbt_version?: string | null;
		scala_version?: string | null;
		/** Adds bundled Java source code to the Maven package. */
		sources_file?: string | null;
		/** A comma-separated values list of tags to add to the package. */
		tags?: string | null;
		/** Adds bundled Java tests to the Maven package. */
		tests_file?: string | null;
		/** The raw version for this package. */
		version?: string | null;
	};
	'packages.validateUpload.mcp': {
		owner: string;
		repo: string;
		/** The primary file for the package. */
		package_file: string;
		/** The release notes for this package (if any). */
		release_notes?: string | null;
		/** If true, the uploaded package will overwrite any others with the same attributes (e.g. same version); otherwise, it will be flagged as a duplicate. */
		republish?: boolean;
		/** A comma-separated values list of tags to add to the package. */
		tags?: string | null;
		/** The raw version for this package. */
		version?: string | null;
	};
	'packages.validateUpload.nix': {
		owner: string;
		repo: string;
		/** The narinfo sidecar metadata file (<storeHash>.narinfo). Optional — the package can be completed later by publishing the matching narinfo via the native HTTP PUT path. */
		narinfo_file?: string | null;
		/** The primary file for the package. */
		package_file: string;
		/** The release notes for this package (if any). */
		release_notes?: string | null;
		/** If true, the uploaded package will overwrite any others with the same attributes (e.g. same version); otherwise, it will be flagged as a duplicate. */
		republish?: boolean;
		/** A comma-separated values list of tags to add to the package. */
		tags?: string | null;
		/** The raw version for this package. */
		version?: string | null;
	};
	'packages.validateUpload.npm': {
		owner: string;
		repo: string;
		/** The default npm dist-tag for this package/version - This will replace any other package/version if they are using the same tag. */
		npm_dist_tag?: string | null;
		/** The primary file for the package. */
		package_file: string;
		/** The release notes for this package (if any). */
		release_notes?: string | null;
		/** If true, the uploaded package will overwrite any others with the same attributes (e.g. same version); otherwise, it will be flagged as a duplicate. */
		republish?: boolean;
		/** A comma-separated values list of tags to add to the package. */
		tags?: string | null;
	};
	'packages.validateUpload.nuget': {
		owner: string;
		repo: string;
		/** The primary file for the package. */
		package_file: string;
		/** The release notes for this package (if any). */
		release_notes?: string | null;
		/** If true, the uploaded package will overwrite any others with the same attributes (e.g. same version); otherwise, it will be flagged as a duplicate. */
		republish?: boolean;
		/** Uploads a symbols file as a separate package */
		symbols_file?: string | null;
		/** A comma-separated values list of tags to add to the package. */
		tags?: string | null;
	};
	'packages.validateUpload.p2': {
		owner: string;
		repo: string;
		/** The primary file for the package. */
		package_file: string;
		/** The release notes for this package (if any). */
		release_notes?: string | null;
		/** If true, the uploaded package will overwrite any others with the same attributes (e.g. same version); otherwise, it will be flagged as a duplicate. */
		republish?: boolean;
		/** A comma-separated values list of tags to add to the package. */
		tags?: string | null;
	};
	'packages.validateUpload.python': {
		owner: string;
		repo: string;
		/** The primary file for the package. */
		package_file: string;
		/** The release notes for this package (if any). */
		release_notes?: string | null;
		/** If true, the uploaded package will overwrite any others with the same attributes (e.g. same version); otherwise, it will be flagged as a duplicate. */
		republish?: boolean;
		/** A comma-separated values list of tags to add to the package. */
		tags?: string | null;
	};
	'packages.validateUpload.raw': {
		owner: string;
		repo: string;
		/** A custom content/media (also known as MIME) type to be sent when downloading this file. By default Cloudsmith will attempt to detect the type, but if you need to override it, you can specify it here. */
		content_type?: string | null;
		/** A textual description of this package. */
		description?: string | null;
		/** The name of this package. */
		name?: string | null;
		/** The primary file for the package. */
		package_file: string;
		/** The release notes for this package (if any). */
		release_notes?: string | null;
		/** If true, the uploaded package will overwrite any others with the same attributes (e.g. same version); otherwise, it will be flagged as a duplicate. */
		republish?: boolean;
		/** A one-liner synopsis of this package. */
		summary?: string | null;
		/** A comma-separated values list of tags to add to the package. */
		tags?: string | null;
		/** The raw version for this package. */
		version?: string | null;
	};
	'packages.validateUpload.rpm': {
		owner: string;
		repo: string;
		/** The distribution to store the package for. */
		distribution: string;
		/** The primary file for the package. */
		package_file: string;
		/** The release notes for this package (if any). */
		release_notes?: string | null;
		/** If true, the uploaded package will overwrite any others with the same attributes (e.g. same version); otherwise, it will be flagged as a duplicate. */
		republish?: boolean;
		/** A comma-separated values list of tags to add to the package. */
		tags?: string | null;
	};
	'packages.validateUpload.ruby': {
		owner: string;
		repo: string;
		/** The primary file for the package. */
		package_file: string;
		/** The release notes for this package (if any). */
		release_notes?: string | null;
		/** If true, the uploaded package will overwrite any others with the same attributes (e.g. same version); otherwise, it will be flagged as a duplicate. */
		republish?: boolean;
		/** A comma-separated values list of tags to add to the package. */
		tags?: string | null;
	};
	'packages.validateUpload.skills': {
		owner: string;
		repo: string;
		changelog?: string | null;
		name: string;
		/** The primary file for the package. */
		package_file: string;
		/** The release notes for this package (if any). */
		release_notes?: string | null;
		/** If true, the uploaded package will overwrite any others with the same attributes (e.g. same version); otherwise, it will be flagged as a duplicate. */
		republish?: boolean;
		/** A comma-separated values list of tags to add to the package. */
		tags?: string | null;
		version: string;
	};
	'packages.validateUpload.swift': {
		owner: string;
		repo: string;
		/** The name of the author of the package. */
		author_name?: string;
		/** The organization of the author. */
		author_org?: string;
		/** The license URL of this package. */
		license_url?: string | null;
		/** The name of this package. */
		name: string;
		/** The primary file for the package. */
		package_file: string;
		/** The URL of the readme for the package. */
		readme_url?: string;
		/** The release notes for this package (if any). */
		release_notes?: string | null;
		/** The URL of the SCM repository for the package. */
		repository_url?: string;
		/** If true, the uploaded package will overwrite any others with the same attributes (e.g. same version); otherwise, it will be flagged as a duplicate. */
		republish?: boolean;
		/** A scope provides a namespace for related packages within the package registry. */
		scope: string;
		/** A comma-separated values list of tags to add to the package. */
		tags?: string | null;
		/** The raw version for this package. */
		version: string;
	};
	'packages.validateUpload.terraform': {
		owner: string;
		repo: string;
		/** The primary file for the package. */
		package_file: string;
		/** The release notes for this package (if any). */
		release_notes?: string | null;
		/** If true, the uploaded package will overwrite any others with the same attributes (e.g. same version); otherwise, it will be flagged as a duplicate. */
		republish?: boolean;
		/** A comma-separated values list of tags to add to the package. */
		tags?: string | null;
	};
	'packages.validateUpload.vagrant': {
		owner: string;
		repo: string;
		/** The name of this package. */
		name: string;
		/** The primary file for the package. */
		package_file: string;
		/** The virtual machine provider for the box. */
		provider: string;
		/** The release notes for this package (if any). */
		release_notes?: string | null;
		/** If true, the uploaded package will overwrite any others with the same attributes (e.g. same version); otherwise, it will be flagged as a duplicate. */
		republish?: boolean;
		/** A comma-separated values list of tags to add to the package. */
		tags?: string | null;
		/** The raw version for this package. */
		version: string;
	};
	'policies.actions.create': {
		/** The `slug_perm` (identifier) of the Policy. */
		policy: string;
		/** The `name` of the Workspace. */
		workspace: string;
		action_type: string;
		/** The order in which this action occurs relative to other actions for the same policy. */
		precedence?: number;
		package_state?: CloudsmithPackageStateEnumInput;
		tags?: Array<string>;
	};
	'policies.actions.delete': {
		/** The `slug_perm` (identifier) of the Action. */
		action: string;
		/** The `slug_perm` (identifier) of the Policy. */
		policy: string;
		/** The `name` of the Workspace. */
		workspace: string;
	};
	'policies.actions.get': {
		/** The `slug_perm` (identifier) of the Action. */
		action: string;
		/** The `slug_perm` (identifier) of the Policy. */
		policy: string;
		/** The `name` of the Workspace. */
		workspace: string;
	};
	'policies.actions.list': {
		/** A page number within the paginated result set. */
		page?: number;
		/** Number of results to return per page. */
		page_size?: number;
		/** The `slug_perm` (identifier) of the Policy. */
		policy: string;
		/** The `name` of the Workspace. */
		workspace: string;
	};
	'policies.actions.replace': {
		/** The `slug_perm` (identifier) of the Action. */
		action: string;
		/** The `slug_perm` (identifier) of the Policy. */
		policy: string;
		/** The `name` of the Workspace. */
		workspace: string;
		action_type: string;
		/** The order in which this action occurs relative to other actions for the same policy. */
		precedence?: number;
		package_state?: CloudsmithPackageStateEnumInput;
		tags?: Array<string>;
	};
	'policies.actions.update': {
		/** The `slug_perm` (identifier) of the Action. */
		action: string;
		/** The `slug_perm` (identifier) of the Policy. */
		policy: string;
		/** The `name` of the Workspace. */
		workspace: string;
		action_type?: string;
		/** The order in which this action occurs relative to other actions for the same policy. */
		precedence?: number;
		package_state?: CloudsmithPackageStateEnumInput;
		tags?: Array<string>;
	};
	'policies.create': {
		/** The `name` of the Workspace. */
		workspace: string;
		/** The description of the Policy. */
		description?: string | null;
		/** The name of the Policy. */
		name: string;
		/** The rego code which constitutes the Policy logic. */
		rego: string;
		/** If true, the policy is enabled. */
		enabled?: boolean;
		/** If true and the policy matches, no further policies are evaluated. */
		is_terminal?: boolean;
		/** The order in which this policy is evaluated relative to other policies. */
		precedence?: number;
	};
	'policies.decisionLogs.get': {
		decision_log_id: string;
		/** Comma-separated fields to include in the response (e.g. `id,correlation_id,policy_output`). */
		fields?: string;
		workspace: string;
	};
	'policies.decisionLogs.list': {
		/** Return only logs newer than this `id`. This operates as an exclusive lower bound, so passing the newest `id` from a previous response fetches everything added since without repeating it. Prefer this over `created_after` for incremental fetches: `created_after` resolves only to the millisecond,… */
		after_id?: string;
		/** Filter by `correlation_id`. */
		correlation_id?: string;
		/** Filter by the datetime at which the log was created. This operates as an inclusive lower bound (greater than or equal to). */
		created_after: string;
		/** Filter by the datetime at which the log was created. This operates as an exclusive upper bound (less than). */
		created_before?: string;
		/** Filter by whether the policy matched the package. */
		match?: boolean | null;
		/** Type of package formats by which to filter logs (e.g. Nuget, Cargo, Raw). Multiple formats can be provided e.g. `package_format=Nuget&package_format=Cargo`. */
		package_format?: Array<
			| 'DEB'
			| 'RPM'
			| 'RUBY'
			| 'PYTHON'
			| 'MAVEN'
			| 'BOWER'
			| 'DOCKER'
			| 'RAW'
			| 'CHOCOLATEY'
			| 'NPM'
			| 'NUGET'
			| 'VAGRANT'
			| 'COMPOSER'
			| 'ALPINE'
			| 'HELM'
			| 'CONAN'
			| 'CARGO'
			| 'LUAROCKS'
			| 'CRAN'
			| 'GO'
			| 'DART'
			| 'COCOAPODS'
			| 'TERRAFORM'
			| 'P2'
			| 'CONDA'
			| 'HEX'
			| 'SWIFT'
			| 'HUGGINGFACE'
			| 'GENERIC'
			| 'VSX'
			| 'MCP'
			| 'NIX'
			| 'SKILLS'
			| 'DEFAULT'
		>;
		/** Filter by package name. */
		package_name?: string;
		/** Filter by package identifier (`slug_perm`). */
		package_slug_perm?: string;
		/** A page number within the paginated result set. */
		page?: number;
		/** Number of results to return per page. */
		page_size?: number;
		/** Filter by policy identifier (`slug_perm`). */
		policy_slug_perm?: string;
		/** Filter by repository identifier (`slug_perm`). */
		repository_slug_perm?: string;
		/** A comma-separated string of fields to sort by. Legal fields are: `id`. Descending order can be expressed by prepending `-` to a field name. */
		sort?: string;
		workspace: string;
	};
	'policies.delete': {
		/** The `slug_perm` (identifier) of the Policy. */
		policy: string;
		/** The `name` of the Workspace. */
		workspace: string;
	};
	'policies.get': {
		/** The `slug_perm` (identifier) of the Policy. */
		policy: string;
		/** The `name` of the Workspace. */
		workspace: string;
	};
	'policies.list': {
		/** A page number within the paginated result set. */
		page?: number;
		/** Number of results to return per page. */
		page_size?: number;
		/** A search string to limit results by name. Legal fields are: `name`, `enabled`. Boolean operators may be used to construct intricate queries. Omitting boolean operators is interpreted as an implicit `AND`. */
		query?: string;
		/** A comma-separated string of fields to sort by. Legal fields are: `created_at`, `enabled`, `name`, `precedence`, `version`, `updated_at`. Descending order can be expressed by prepending `-` to a field name. */
		sort?: string;
		/** The `name` of the Workspace. */
		workspace: string;
	};
	'policies.replace': {
		/** The `slug_perm` (identifier) of the Policy. */
		policy: string;
		/** The `name` of the Workspace. */
		workspace: string;
		/** The description of the Policy. */
		description?: string | null;
		/** The name of the Policy. */
		name: string;
		/** The rego code which constitutes the Policy logic. */
		rego: string;
		/** If true, the policy is enabled. */
		enabled?: boolean;
		/** If true and the policy matches, no further policies are evaluated. */
		is_terminal?: boolean;
		/** The order in which this policy is evaluated relative to other policies. */
		precedence?: number;
	};
	'policies.simulate': {
		/** A [package search](https://help.cloudsmith.io/docs/search-packages) query by which to filter the packages being evaluated. */
		package_query_string?: string;
		/** A page number within the paginated result set. */
		page?: number;
		/** Number of results to return per page. */
		page_size?: number;
		/** The `slug_perm` (identifier) of the Policy. */
		policy: string;
		/** The `name` of the Workspace. */
		workspace: string;
	};
	'policies.update': {
		/** The `slug_perm` (identifier) of the Policy. */
		policy: string;
		/** The `name` of the Workspace. */
		workspace: string;
		/** The description of the Policy. */
		description?: string | null;
		/** The name of the Policy. */
		name?: string;
		/** The rego code which constitutes the Policy logic. */
		rego?: string;
		/** If true, the policy is enabled. */
		enabled?: boolean;
		/** If true and the policy matches, no further policies are evaluated. */
		is_terminal?: boolean;
		/** The order in which this policy is evaluated relative to other policies. */
		precedence?: number;
	};
	'policies.validate': {
		/** The `name` of the Workspace. */
		workspace: string;
		/** The Rego policy source to validate. Maximum 256 KB. Not persisted. */
		rego: string;
	};
	'quota.get': {
		owner: string;
	};
	'quota.getHistory': {
		owner: string;
	};
	'quota.getOpenSource': {
		owner: string;
	};
	'quota.getOpenSourceHistory': {
		owner: string;
	};
	'rateLimits.get': Record<string, never>;
	'recycleBin.action': {
		owner: string;
		/** The action to perform on soft-deleted packages. */
		action: 'hard_delete' | 'restore';
		/** A list of soft-deleted package identifiers to action. */
		identifiers: Array<string>;
		/** The repository name to filter packages to. If not provided, the action will be performed across all accessible repositories in the workspace. */
		repository?: string;
	};
	'recycleBin.list': {
		owner: string;
		/** A page number within the paginated result set. */
		page?: number;
		/** Number of results to return per page. */
		page_size?: number;
		/** Filter packages by repository slug */
		repository?: string;
	};
	'repos.connected.create': {
		owner: string;
		identifier: string;
		is_active?: boolean;
		/** Repositories are checked in ascending order (starting at 1). If multiple repositories have the same priority, the oldest one is used first. */
		priority?: number;
		/** The slug of the target repository to connect to. */
		target_repository: string;
	};
	'repos.connected.delete': {
		owner: string;
		identifier: string;
		slug_perm: string;
	};
	'repos.connected.get': {
		owner: string;
		identifier: string;
		slug_perm: string;
	};
	'repos.connected.list': {
		owner: string;
		identifier: string;
		/** A page number within the paginated result set. */
		page?: number;
		/** Number of results to return per page. */
		page_size?: number;
	};
	'repos.connected.replace': {
		owner: string;
		identifier: string;
		slug_perm: string;
		is_active?: boolean;
		/** Repositories are checked in ascending order (starting at 1). If multiple repositories have the same priority, the oldest one is used first. */
		priority?: number;
		/** The slug of the target repository to connect to. */
		target_repository: string;
	};
	'repos.connected.update': {
		owner: string;
		identifier: string;
		slug_perm: string;
		is_active?: boolean;
		/** Repositories are checked in ascending order (starting at 1). If multiple repositories have the same priority, the oldest one is used first. */
		priority?: number;
		/** The slug of the target repository to connect to. */
		target_repository?: string;
	};
	'repos.create': {
		owner: string;
		/** Broadcasting status of a repository. */
		broadcast_state?: 'Off' | 'Private' | 'Internal' | 'Public' | 'Open-Source';
		/** The repository content kind determines whether this repository contains packages, or provides a distribution of packages from other repositories. You can only select the content kind at repository creation time. */
		content_kind?: 'Standard' | 'Distribution' | 'Upstream';
		/** If checked, missing credentials for this repository where basic authentication is required shall present an enriched value in the 'WWW-Authenticate' header containing the namespace and repository. This can be useful for tooling such as SBT where the authentication realm is used to distinguish… */
		contextual_auth_realm?: boolean;
		/** If checked, users can copy any of their own packages that they have uploaded, assuming that they still have write privilege for the repository. This takes precedence over privileges configured in the 'Access Controls' section of the repository, and any inherited from the org. */
		copy_own?: boolean;
		/** This defines the minimum level of privilege required for a user to copy packages. Unless the package was uploaded by that user, in which the permission may be overridden by the user-specific copy setting. */
		copy_packages?: 'Admin' | 'Write' | 'Read';
		/** When enabled, all pushed (or pulled from upstream) OCI packages and artifacts will be signed using cosign with the repository's ECDSA key. This generates a distinct cosign signature artifact per artifact. */
		cosign_signing_enabled?: boolean;
		/** This defines the default level of privilege that all of your organization members have for this repository. This does not include collaborators, but applies to any member of the org regardless of their own membership role (i.e. it applies to owners, managers and members). Be careful if setting… */
		default_privilege?: 'Admin' | 'Write' | 'Read' | 'None';
		/** If checked, users can delete any of their own packages that they have uploaded, assuming that they still have write privilege for the repository. This takes precedence over privileges configured in the 'Access Controls' section of the repository, and any inherited from the org. */
		delete_own?: boolean;
		/** This defines the minimum level of privilege required for a user to delete packages. Unless the package was uploaded by that user, in which the permission may be overridden by the user-specific delete setting. */
		delete_packages?: 'Admin' | 'Write';
		/** A description of the repository's purpose/contents. */
		description?: string;
		/** The repositories distributed through this repo. Adding repos here is only valid if the content_kind is DISTRIBUTION. */
		distributes?: Array<string>;
		/** If checked, refresh tokens will be issued in addition to access tokens for Docker authentication. This allows unlimited extension of the lifetime of access tokens. */
		docker_refresh_tokens_enabled?: boolean;
		/** If checked, downloads will explicitly require acceptance of an EULA. */
		enforce_eula?: boolean;
		/** If checked, HTML indexes will be generated that list all available generic packages in the repository. */
		generic_package_index_enabled?: boolean;
		/** If checked, files contained in packages will be indexed, which increase the synchronisation time required for packages. Note that it is recommended you keep this enabled unless the synchronisation time is significantly impacted. */
		index_files?: boolean;
		/** If checked, this repository will be hidden from the list of public broadcasts for the workspace. */
		is_public_hidden?: boolean;
		/** This defines the minimum level of privilege required for a user to manage entitlement tokens with private repositories. Management is the ability to create, alter, enable, disable or delete all tokens without a repository. */
		manage_entitlements_privilege?: 'Admin' | 'Write' | 'Read';
		/** If checked, users can move any of their own packages that they have uploaded, assuming that they still have write privilege for the repository. This takes precedence over privileges configured in the 'Access Controls' section of the repository, and any inherited from the org. */
		move_own?: boolean;
		/** This defines the minimum level of privilege required for a user to move packages. Unless the package was uploaded by that user, in which the permission may be overridden by the user-specific move setting. */
		move_packages?: 'Admin' | 'Write' | 'Read';
		/** A descriptive name for the repository. */
		name: string;
		/** If checked, npm packages cached from an upstream are served with Cloudsmith's own publish time and signature instead of the upstream's. Otherwise the upstream's are served, and left out when the upstream didn't provide them. */
		npm_serve_cloudsmith_publish_data?: boolean;
		/** If checked, npm distribution tags from configured upstreams will take precedence over matching local tags. When both upstream and local repositories have the same tag name (e.g., 'latest'), the upstream tag will be used instead of the local one, even if the local repository has a semantically… */
		npm_upstream_tags_take_precedence?: boolean;
		/** When enabled, all pushed (or pulled from upstream) nuget packages and artifacts will be signed using the repository's X.509 RSA certificate. Additionally, the nuget RepositorySignature index will list all of the repository's signing certificates including the ones from configured upstreams. */
		nuget_native_signing_enabled?: boolean;
		/** The SPDX identifier of the open source license. */
		open_source_license?: string | null;
		/** The URL to the Open-Source project, used for validating that the project meets the requirements for Open-Source. */
		open_source_project_url?: string | null;
		/** If checked, Npm packages that are not in the repository when requested by clients will automatically be proxied from the public npmjs.org registry. If there is at least one version for a package, others will not be proxied. */
		proxy_npmjs?: boolean;
		/** If checked, Python packages that are not in the repository when requested by clients will automatically be proxied from the public pypi.python.org registry. If there is at least one version for a package, others will not be proxied. */
		proxy_pypi?: boolean;
		/** If checked, HTML and JSON indexes will be generated that list all available raw packages in the repository. */
		raw_package_index_enabled?: boolean;
		/** If checked, the HTML and JSON indexes will display raw package GPG signatures alongside the index packages. */
		raw_package_index_signatures_enabled?: boolean;
		/** This defines the minimum level of privilege required for a user to republish packages. Unless the package was uploaded by that user, in which the permission may be overridden by the user-specific republish setting. Please note that the user still requires the privilege to delete packages that… */
		replace_packages?: 'Admin' | 'Write';
		/** If checked, uploaded packages will overwrite/replace any others with the same attributes (e.g. same version) by default. This only applies if the user has the required privilege for the republishing AND has the required privilege to delete existing packages that they don't own. */
		replace_packages_by_default?: boolean;
		/** The repository type changes how it is accessed and billed. Private repositories are visible only to you or authorized delegates. Public repositories are visible to all Cloudsmith users. */
		repository_type_str?: 'Public' | 'Private' | 'Open-Source';
		/** If checked, users can resync any of their own packages that they have uploaded, assuming that they still have write privilege for the repository. This takes precedence over privileges configured in the 'Access Controls' section of the repository, and any inherited from the org. */
		resync_own?: boolean;
		/** This defines the minimum level of privilege required for a user to resync packages. Unless the package was uploaded by that user, in which the permission may be overridden by the user-specific resync setting. */
		resync_packages?: 'Admin' | 'Write';
		/** If checked, users can scan any of their own packages that they have uploaded, assuming that they still have write privilege for the repository. This takes precedence over privileges configured in the 'Access Controls' section of the repository, and any inherited from the org. */
		scan_own?: boolean;
		/** This defines the minimum level of privilege required for a user to scan packages. Unless the package was uploaded by that user, in which the permission may be overridden by the user-specific scan setting. */
		scan_packages?: 'Admin' | 'Write' | 'Read';
		/** If checked, the Set Me Up help for all formats will always be shown, even if you don't have packages of that type uploaded. Otherwise, help will only be shown for packages that are in the repository. For example, if you have uploaded only NuGet packages, then the Set Me Up help for NuGet… */
		show_setup_all?: boolean;
		/** How skills from GitHub upstreams are versioned. SEMANTIC_VERSION_WITH_COMMIT_SHA_FALLBACK offers a skill by the semantic version its SKILL.md declares, else by its git commit SHA. STRICT_SEMANTIC_VERSION only offers skills that declare a semantic version. Indexing doesn't depend on this setting,… */
		skills_versioning?:
			| 'SEMANTIC_VERSION_WITH_COMMIT_SHA_FALLBACK'
			| 'STRICT_SEMANTIC_VERSION';
		/** The slug identifies the repository in URIs. */
		slug?: string;
		/** The Cloudsmith region in which package files are stored. */
		storage_region?: string;
		/** If checked, npm packages will be validated strictly to ensure the package matches specifcation. You can turn this on if you want to guarantee that the packages will work with npm-cli and other tools correctly. */
		strict_npm_validation?: boolean;
		/** If checked, packages pushed with a pre-release component on that version will be marked with the 'latest' tag. Note that if unchecked, a repository containing ONLY pre-release versions, will have no version marked latest which may cause incompatibility with native tools */
		tag_pre_releases_as_latest?: boolean;
		/** If checked, a 'Label' field will be present in Debian-based repositories. It will contain a string that identifies the entitlement token used to authenticate the repository, in the form of 'source=t-<identifier>'; or 'source=none' if no token was used. You can use this to help with pinning. */
		use_debian_labels?: boolean;
		/** If checked, dependencies of uploaded Cargo crates which do not set an explicit value for "registry" will be assumed to be available from crates.io. If unchecked, dependencies with unspecified "registry" values will be assumed to be available in the registry being uploaded to. Uncheck this if you… */
		use_default_cargo_upstream?: boolean;
		/** This defines the minimum level of privilege required for a user to see/use entitlement tokens with private repositories. If a user does not have the permission, they will only be able to download packages using other credentials, such as email/password via basic authentication. Use this if you… */
		use_entitlements_privilege?: 'Admin' | 'Write' | 'Read';
		/** If checked, noarch packages (if supported) are enabled in installations/configurations. A noarch package is one that is not tied to specific system architecture (like i686). */
		use_noarch_packages?: boolean;
		/** If checked, source packages (if supported) are enabled in installations/configurations. A source package is one that contains source code rather than built binaries. */
		use_source_packages?: boolean;
		/** If checked, vulnerability scanning will be enabled for all supported packages within this repository. */
		use_vulnerability_scanning?: boolean;
		/** If checked, users can use and manage their own user-specific entitlement token for the repository (if private). Otherwise, user-specific entitlements are disabled for all users. */
		user_entitlements_enabled?: boolean;
		/** This defines the minimum level of privilege required for a user to view repository statistics, to include entitlement-based usage, if applicable. If a user does not have the permission, they won't be able to view any statistics, either via the UI, API or CLI. */
		view_statistics?: 'Admin' | 'Write' | 'Read';
	};
	'repos.delete': {
		owner: string;
		identifier: string;
	};
	'repos.ecdsaKey.get': {
		owner: string;
		identifier: string;
	};
	'repos.ecdsaKey.regenerate': {
		owner: string;
		identifier: string;
	};
	'repos.ecdsaKey.set': {
		owner: string;
		identifier: string;
		/** The ECDSA passphrase used for signing. */
		ecdsa_passphrase?: string;
		/** The ECDSA private key. */
		ecdsa_private_key: string;
	};
	'repos.ed25519Key.get': {
		owner: string;
		identifier: string;
	};
	'repos.ed25519Key.regenerate': {
		owner: string;
		identifier: string;
	};
	'repos.ed25519Key.set': {
		owner: string;
		identifier: string;
		/** The Ed25519 passphrase used for signing. */
		ed25519_passphrase?: string;
		/** The Ed25519 private key. */
		ed25519_private_key: string;
	};
	'repos.geoip.disable': {
		owner: string;
		identifier: string;
	};
	'repos.geoip.enable': {
		owner: string;
		identifier: string;
	};
	'repos.geoip.get': {
		owner: string;
		identifier: string;
	};
	'repos.geoip.getStatus': {
		owner: string;
		identifier: string;
	};
	'repos.geoip.replace': {
		owner: string;
		identifier: string;
		cidr: CloudsmithRepositoryGeoIpCidrInput;
		country_code: CloudsmithRepositoryGeoIpCountryCodeInput;
	};
	'repos.geoip.test': {
		owner: string;
		identifier: string;
		/** The IP addresses to test against this repository */
		addresses: Array<string>;
	};
	'repos.geoip.update': {
		owner: string;
		identifier: string;
		cidr?: CloudsmithRepositoryGeoIpCidrInput;
		country_code?: CloudsmithRepositoryGeoIpCountryCodeInput;
	};
	'repos.get': {
		owner: string;
		identifier: string;
	};
	'repos.gpgKey.get': {
		owner: string;
		identifier: string;
	};
	'repos.gpgKey.regenerate': {
		owner: string;
		identifier: string;
	};
	'repos.gpgKey.set': {
		owner: string;
		identifier: string;
		/** The GPG passphrase used for signing. */
		gpg_passphrase?: string;
		/** The GPG private key. */
		gpg_private_key: string;
	};
	'repos.list': {
		/** A page number within the paginated result set. */
		page?: number;
		/** Number of results to return per page. */
		page_size?: number;
	};
	'repos.listForWorkspace': {
		owner: string;
		/** A page number within the paginated result set. */
		page?: number;
		/** Number of results to return per page. */
		page_size?: number;
		/** A search term for querying repositories. Available options are: name, slug. Explicit filters: broadcast_state, repository_type. */
		query?: string;
		/** A field for sorting objects in ascending or descending order. Available options are: created_at, downloads, favorites, name, package_count, size. */
		sort?: string;
	};
	'repos.privileges.list': {
		owner: string;
		identifier: string;
		/** A page number within the paginated result set. */
		page?: number;
		/** Number of results to return per page. */
		page_size?: number;
	};
	'repos.privileges.replace': {
		owner: string;
		identifier: string;
		/** List of objects with explicit privileges to the repository. */
		privileges: Array<CloudsmithRepositoryPrivilegeDictInput>;
	};
	'repos.privileges.update': {
		owner: string;
		identifier: string;
		/** List of objects with explicit privileges to the repository. */
		privileges?: Array<CloudsmithRepositoryPrivilegeDictInput>;
	};
	'repos.retention.get': {
		owner: string;
		repo: string;
	};
	'repos.retention.update': {
		owner: string;
		repo: string;
		/** The maximum X number of packages to retain. */
		retention_count_limit?: number;
		/** The X number of days of packages to retain. */
		retention_days_limit?: number;
		/** If checked, the retention lifecycle rules will be activated for the repository. Any packages that don't match will be deleted automatically, and the rest are retained. */
		retention_enabled?: boolean;
		/** If checked, retention will apply to packages by package formats rather than across all package formats.For example, when retaining by a limit of 1 and you upload PythonPkg 1.0 and RubyPkg 1.0, no packages are deleted because they are different formats. */
		retention_group_by_format?: boolean;
		/** If checked, retention will apply to groups of packages by name rather than all packages.<br>For example, when retaining by a limit of 1 and you upload PkgA 1.0, PkgB 1.0 and PkgB 1.1; only PkgB 1.0 is deleted because there are two (2) PkgBs and one (1) PkgA. */
		retention_group_by_name?: boolean;
		/** If checked, retention will apply to packages by package type (e.g. by binary, by source, etc.), rather than across all package types for one or more formats. <br>For example, when retaining by a limit of 1 and you upload DebPackage 1.0 and DebSourcePackage 1.0, no packages are deleted because… */
		retention_group_by_package_type?: boolean;
		/** A package search expression which, if provided, filters the packages to be deleted.<br>For example, a search expression of `name:foo` will result in only packages called 'foo' being deleted, or a search expression of `tag:~latest` will prevent any packages tagged 'latest' from being… */
		retention_package_query_string?: string | null;
		/** The maximum X total size (in bytes) of packages to retain. */
		retention_size_limit?: number;
	};
	'repos.rsaKey.get': {
		owner: string;
		identifier: string;
	};
	'repos.rsaKey.regenerate': {
		owner: string;
		identifier: string;
	};
	'repos.rsaKey.set': {
		owner: string;
		identifier: string;
		/** The RSA passphrase used for signing. */
		rsa_passphrase?: string;
		/** The RSA private key. */
		rsa_private_key: string;
	};
	'repos.transferRegion': {
		owner: string;
		repo: string;
		/** The Cloudsmith region in which package files are stored. */
		storage_region?: string;
	};
	'repos.update': {
		owner: string;
		identifier: string;
		/** Broadcasting status of a repository. */
		broadcast_state?: 'Off' | 'Private' | 'Internal' | 'Public' | 'Open-Source';
		/** The repository content kind determines whether this repository contains packages, or provides a distribution of packages from other repositories. You can only select the content kind at repository creation time. */
		content_kind?: 'Standard' | 'Distribution' | 'Upstream';
		/** If checked, missing credentials for this repository where basic authentication is required shall present an enriched value in the 'WWW-Authenticate' header containing the namespace and repository. This can be useful for tooling such as SBT where the authentication realm is used to distinguish… */
		contextual_auth_realm?: boolean;
		/** If checked, users can copy any of their own packages that they have uploaded, assuming that they still have write privilege for the repository. This takes precedence over privileges configured in the 'Access Controls' section of the repository, and any inherited from the org. */
		copy_own?: boolean;
		/** This defines the minimum level of privilege required for a user to copy packages. Unless the package was uploaded by that user, in which the permission may be overridden by the user-specific copy setting. */
		copy_packages?: 'Admin' | 'Write' | 'Read';
		/** When enabled, all pushed (or pulled from upstream) OCI packages and artifacts will be signed using cosign with the repository's ECDSA key. This generates a distinct cosign signature artifact per artifact. */
		cosign_signing_enabled?: boolean;
		/** This defines the default level of privilege that all of your organization members have for this repository. This does not include collaborators, but applies to any member of the org regardless of their own membership role (i.e. it applies to owners, managers and members). Be careful if setting… */
		default_privilege?: 'Admin' | 'Write' | 'Read' | 'None';
		/** If checked, users can delete any of their own packages that they have uploaded, assuming that they still have write privilege for the repository. This takes precedence over privileges configured in the 'Access Controls' section of the repository, and any inherited from the org. */
		delete_own?: boolean;
		/** This defines the minimum level of privilege required for a user to delete packages. Unless the package was uploaded by that user, in which the permission may be overridden by the user-specific delete setting. */
		delete_packages?: 'Admin' | 'Write';
		/** A description of the repository's purpose/contents. */
		description?: string;
		/** The repositories distributed through this repo. Adding repos here is only valid if the content_kind is DISTRIBUTION. */
		distributes?: Array<string>;
		/** If checked, refresh tokens will be issued in addition to access tokens for Docker authentication. This allows unlimited extension of the lifetime of access tokens. */
		docker_refresh_tokens_enabled?: boolean;
		/** If checked, downloads will explicitly require acceptance of an EULA. */
		enforce_eula?: boolean;
		/** If checked, HTML indexes will be generated that list all available generic packages in the repository. */
		generic_package_index_enabled?: boolean;
		/** If checked, files contained in packages will be indexed, which increase the synchronisation time required for packages. Note that it is recommended you keep this enabled unless the synchronisation time is significantly impacted. */
		index_files?: boolean;
		/** If checked, this repository will be hidden from the list of public broadcasts for the workspace. */
		is_public_hidden?: boolean;
		/** This defines the minimum level of privilege required for a user to manage entitlement tokens with private repositories. Management is the ability to create, alter, enable, disable or delete all tokens without a repository. */
		manage_entitlements_privilege?: 'Admin' | 'Write' | 'Read';
		/** If checked, users can move any of their own packages that they have uploaded, assuming that they still have write privilege for the repository. This takes precedence over privileges configured in the 'Access Controls' section of the repository, and any inherited from the org. */
		move_own?: boolean;
		/** This defines the minimum level of privilege required for a user to move packages. Unless the package was uploaded by that user, in which the permission may be overridden by the user-specific move setting. */
		move_packages?: 'Admin' | 'Write' | 'Read';
		/** A descriptive name for the repository. */
		name?: string;
		/** If checked, npm packages cached from an upstream are served with Cloudsmith's own publish time and signature instead of the upstream's. Otherwise the upstream's are served, and left out when the upstream didn't provide them. */
		npm_serve_cloudsmith_publish_data?: boolean;
		/** If checked, npm distribution tags from configured upstreams will take precedence over matching local tags. When both upstream and local repositories have the same tag name (e.g., 'latest'), the upstream tag will be used instead of the local one, even if the local repository has a semantically… */
		npm_upstream_tags_take_precedence?: boolean;
		/** When enabled, all pushed (or pulled from upstream) nuget packages and artifacts will be signed using the repository's X.509 RSA certificate. Additionally, the nuget RepositorySignature index will list all of the repository's signing certificates including the ones from configured upstreams. */
		nuget_native_signing_enabled?: boolean;
		/** The SPDX identifier of the open source license. */
		open_source_license?: string | null;
		/** The URL to the Open-Source project, used for validating that the project meets the requirements for Open-Source. */
		open_source_project_url?: string | null;
		/** If checked, Npm packages that are not in the repository when requested by clients will automatically be proxied from the public npmjs.org registry. If there is at least one version for a package, others will not be proxied. */
		proxy_npmjs?: boolean;
		/** If checked, Python packages that are not in the repository when requested by clients will automatically be proxied from the public pypi.python.org registry. If there is at least one version for a package, others will not be proxied. */
		proxy_pypi?: boolean;
		/** If checked, HTML and JSON indexes will be generated that list all available raw packages in the repository. */
		raw_package_index_enabled?: boolean;
		/** If checked, the HTML and JSON indexes will display raw package GPG signatures alongside the index packages. */
		raw_package_index_signatures_enabled?: boolean;
		/** This defines the minimum level of privilege required for a user to republish packages. Unless the package was uploaded by that user, in which the permission may be overridden by the user-specific republish setting. Please note that the user still requires the privilege to delete packages that… */
		replace_packages?: 'Admin' | 'Write';
		/** If checked, uploaded packages will overwrite/replace any others with the same attributes (e.g. same version) by default. This only applies if the user has the required privilege for the republishing AND has the required privilege to delete existing packages that they don't own. */
		replace_packages_by_default?: boolean;
		/** The repository type changes how it is accessed and billed. Private repositories are visible only to you or authorized delegates. Public repositories are visible to all Cloudsmith users. */
		repository_type_str?: 'Public' | 'Private' | 'Open-Source';
		/** If checked, users can resync any of their own packages that they have uploaded, assuming that they still have write privilege for the repository. This takes precedence over privileges configured in the 'Access Controls' section of the repository, and any inherited from the org. */
		resync_own?: boolean;
		/** This defines the minimum level of privilege required for a user to resync packages. Unless the package was uploaded by that user, in which the permission may be overridden by the user-specific resync setting. */
		resync_packages?: 'Admin' | 'Write';
		/** If checked, users can scan any of their own packages that they have uploaded, assuming that they still have write privilege for the repository. This takes precedence over privileges configured in the 'Access Controls' section of the repository, and any inherited from the org. */
		scan_own?: boolean;
		/** This defines the minimum level of privilege required for a user to scan packages. Unless the package was uploaded by that user, in which the permission may be overridden by the user-specific scan setting. */
		scan_packages?: 'Admin' | 'Write' | 'Read';
		/** If checked, the Set Me Up help for all formats will always be shown, even if you don't have packages of that type uploaded. Otherwise, help will only be shown for packages that are in the repository. For example, if you have uploaded only NuGet packages, then the Set Me Up help for NuGet… */
		show_setup_all?: boolean;
		/** How skills from GitHub upstreams are versioned. SEMANTIC_VERSION_WITH_COMMIT_SHA_FALLBACK offers a skill by the semantic version its SKILL.md declares, else by its git commit SHA. STRICT_SEMANTIC_VERSION only offers skills that declare a semantic version. Indexing doesn't depend on this setting,… */
		skills_versioning?:
			| 'SEMANTIC_VERSION_WITH_COMMIT_SHA_FALLBACK'
			| 'STRICT_SEMANTIC_VERSION';
		/** The slug identifies the repository in URIs. */
		slug?: string;
		/** If checked, npm packages will be validated strictly to ensure the package matches specifcation. You can turn this on if you want to guarantee that the packages will work with npm-cli and other tools correctly. */
		strict_npm_validation?: boolean;
		/** If checked, packages pushed with a pre-release component on that version will be marked with the 'latest' tag. Note that if unchecked, a repository containing ONLY pre-release versions, will have no version marked latest which may cause incompatibility with native tools */
		tag_pre_releases_as_latest?: boolean;
		/** If checked, a 'Label' field will be present in Debian-based repositories. It will contain a string that identifies the entitlement token used to authenticate the repository, in the form of 'source=t-<identifier>'; or 'source=none' if no token was used. You can use this to help with pinning. */
		use_debian_labels?: boolean;
		/** If checked, dependencies of uploaded Cargo crates which do not set an explicit value for "registry" will be assumed to be available from crates.io. If unchecked, dependencies with unspecified "registry" values will be assumed to be available in the registry being uploaded to. Uncheck this if you… */
		use_default_cargo_upstream?: boolean;
		/** This defines the minimum level of privilege required for a user to see/use entitlement tokens with private repositories. If a user does not have the permission, they will only be able to download packages using other credentials, such as email/password via basic authentication. Use this if you… */
		use_entitlements_privilege?: 'Admin' | 'Write' | 'Read';
		/** If checked, noarch packages (if supported) are enabled in installations/configurations. A noarch package is one that is not tied to specific system architecture (like i686). */
		use_noarch_packages?: boolean;
		/** If checked, source packages (if supported) are enabled in installations/configurations. A source package is one that contains source code rather than built binaries. */
		use_source_packages?: boolean;
		/** If checked, vulnerability scanning will be enabled for all supported packages within this repository. */
		use_vulnerability_scanning?: boolean;
		/** If checked, users can use and manage their own user-specific entitlement token for the repository (if private). Otherwise, user-specific entitlements are disabled for all users. */
		user_entitlements_enabled?: boolean;
		/** This defines the minimum level of privilege required for a user to view repository statistics, to include entitlement-based usage, if applicable. If a user does not have the permission, they won't be able to view any statistics, either via the UI, API or CLI. */
		view_statistics?: 'Admin' | 'Write' | 'Read';
	};
	'repos.x509EcdsaCertificate.get': {
		owner: string;
		identifier: string;
	};
	'repos.x509RsaCertificate.get': {
		owner: string;
		identifier: string;
	};
	'status.check': Record<string, never>;
	'storageRegions.get': {
		slug: string;
	};
	'storageRegions.list': Record<string, never>;
	'upstreams.alpine.create': {
		owner: string;
		identifier: string;
		/** The authentication mode to use when accessing this upstream. */
		auth_mode?: 'None' | 'Username and Password';
		/** Secret to provide with requests to upstream. */
		auth_secret?: string | null;
		/** Username to provide with requests to upstream. */
		auth_username?: string | null;
		/** The key for extra header #1 to send to upstream. */
		extra_header_1?: string | null;
		/** The key for extra header #2 to send to upstream. */
		extra_header_2?: string | null;
		/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_1?: string | null;
		/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_2?: string | null;
		/** Whether or not this upstream is active and ready for requests. */
		is_active?: boolean;
		/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
		mode?: 'Proxy Only' | 'Cache and Proxy' | 'Cache Only';
		/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
		name: string;
		/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
		priority?: number;
		/** When provided, Cloudsmith will fetch and validate the RSA public key at this URL and use it to verify package signatures from this upstream. */
		rsa_key_url?: string | null;
		/** The RSA signature verification mode for this upstream. */
		rsa_verification?: 'Allow All' | 'Warn on Invalid' | 'Reject Invalid';
		/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
		upstream_url: string;
		/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
		verify_ssl?: boolean;
	};
	'upstreams.alpine.delete': {
		owner: string;
		identifier: string;
		slug_perm: string;
	};
	'upstreams.alpine.get': {
		owner: string;
		identifier: string;
		slug_perm: string;
	};
	'upstreams.alpine.list': {
		owner: string;
		identifier: string;
		/** A page number within the paginated result set. */
		page?: number;
		/** Number of results to return per page. */
		page_size?: number;
	};
	'upstreams.alpine.replace': {
		owner: string;
		identifier: string;
		slug_perm: string;
		/** The authentication mode to use when accessing this upstream. */
		auth_mode?: 'None' | 'Username and Password';
		/** Secret to provide with requests to upstream. */
		auth_secret?: string | null;
		/** Username to provide with requests to upstream. */
		auth_username?: string | null;
		/** The key for extra header #1 to send to upstream. */
		extra_header_1?: string | null;
		/** The key for extra header #2 to send to upstream. */
		extra_header_2?: string | null;
		/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_1?: string | null;
		/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_2?: string | null;
		/** Whether or not this upstream is active and ready for requests. */
		is_active?: boolean;
		/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
		mode?: 'Proxy Only' | 'Cache and Proxy' | 'Cache Only';
		/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
		name: string;
		/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
		priority?: number;
		/** When provided, Cloudsmith will fetch and validate the RSA public key at this URL and use it to verify package signatures from this upstream. */
		rsa_key_url?: string | null;
		/** The RSA signature verification mode for this upstream. */
		rsa_verification?: 'Allow All' | 'Warn on Invalid' | 'Reject Invalid';
		/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
		upstream_url: string;
		/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
		verify_ssl?: boolean;
	};
	'upstreams.alpine.update': {
		owner: string;
		identifier: string;
		slug_perm: string;
		/** The authentication mode to use when accessing this upstream. */
		auth_mode?: 'None' | 'Username and Password';
		/** Secret to provide with requests to upstream. */
		auth_secret?: string | null;
		/** Username to provide with requests to upstream. */
		auth_username?: string | null;
		/** The key for extra header #1 to send to upstream. */
		extra_header_1?: string | null;
		/** The key for extra header #2 to send to upstream. */
		extra_header_2?: string | null;
		/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_1?: string | null;
		/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_2?: string | null;
		/** Whether or not this upstream is active and ready for requests. */
		is_active?: boolean;
		/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
		mode?: 'Proxy Only' | 'Cache and Proxy' | 'Cache Only';
		/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
		name?: string;
		/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
		priority?: number;
		/** When provided, Cloudsmith will fetch and validate the RSA public key at this URL and use it to verify package signatures from this upstream. */
		rsa_key_url?: string | null;
		/** The RSA signature verification mode for this upstream. */
		rsa_verification?: 'Allow All' | 'Warn on Invalid' | 'Reject Invalid';
		/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
		upstream_url?: string;
		/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
		verify_ssl?: boolean;
	};
	'upstreams.cargo.create': {
		owner: string;
		identifier: string;
		/** The authentication mode to use when accessing this upstream. */
		auth_mode?: 'None' | 'Username and Password';
		/** Secret to provide with requests to upstream. */
		auth_secret?: string | null;
		/** Username to provide with requests to upstream. */
		auth_username?: string | null;
		/** The key for extra header #1 to send to upstream. */
		extra_header_1?: string | null;
		/** The key for extra header #2 to send to upstream. */
		extra_header_2?: string | null;
		/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_1?: string | null;
		/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_2?: string | null;
		/** Whether or not this upstream is active and ready for requests. */
		is_active?: boolean;
		/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
		mode?: 'Proxy Only' | 'Cache and Proxy' | 'Cache Only';
		/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
		name: string;
		/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
		priority?: number;
		/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
		upstream_url: string;
		/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
		verify_ssl?: boolean;
	};
	'upstreams.cargo.delete': {
		owner: string;
		identifier: string;
		slug_perm: string;
	};
	'upstreams.cargo.get': {
		owner: string;
		identifier: string;
		slug_perm: string;
	};
	'upstreams.cargo.list': {
		owner: string;
		identifier: string;
		/** A page number within the paginated result set. */
		page?: number;
		/** Number of results to return per page. */
		page_size?: number;
	};
	'upstreams.cargo.replace': {
		owner: string;
		identifier: string;
		slug_perm: string;
		/** The authentication mode to use when accessing this upstream. */
		auth_mode?: 'None' | 'Username and Password';
		/** Secret to provide with requests to upstream. */
		auth_secret?: string | null;
		/** Username to provide with requests to upstream. */
		auth_username?: string | null;
		/** The key for extra header #1 to send to upstream. */
		extra_header_1?: string | null;
		/** The key for extra header #2 to send to upstream. */
		extra_header_2?: string | null;
		/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_1?: string | null;
		/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_2?: string | null;
		/** Whether or not this upstream is active and ready for requests. */
		is_active?: boolean;
		/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
		mode?: 'Proxy Only' | 'Cache and Proxy' | 'Cache Only';
		/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
		name: string;
		/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
		priority?: number;
		/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
		upstream_url: string;
		/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
		verify_ssl?: boolean;
	};
	'upstreams.cargo.update': {
		owner: string;
		identifier: string;
		slug_perm: string;
		/** The authentication mode to use when accessing this upstream. */
		auth_mode?: 'None' | 'Username and Password';
		/** Secret to provide with requests to upstream. */
		auth_secret?: string | null;
		/** Username to provide with requests to upstream. */
		auth_username?: string | null;
		/** The key for extra header #1 to send to upstream. */
		extra_header_1?: string | null;
		/** The key for extra header #2 to send to upstream. */
		extra_header_2?: string | null;
		/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_1?: string | null;
		/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_2?: string | null;
		/** Whether or not this upstream is active and ready for requests. */
		is_active?: boolean;
		/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
		mode?: 'Proxy Only' | 'Cache and Proxy' | 'Cache Only';
		/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
		name?: string;
		/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
		priority?: number;
		/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
		upstream_url?: string;
		/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
		verify_ssl?: boolean;
	};
	'upstreams.composer.create': {
		owner: string;
		identifier: string;
		/** The authentication mode to use when accessing this upstream. */
		auth_mode?: 'None' | 'Username and Password';
		/** Secret to provide with requests to upstream. */
		auth_secret?: string | null;
		/** Username to provide with requests to upstream. */
		auth_username?: string | null;
		/** The key for extra header #1 to send to upstream. */
		extra_header_1?: string | null;
		/** The key for extra header #2 to send to upstream. */
		extra_header_2?: string | null;
		/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_1?: string | null;
		/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_2?: string | null;
		/** Whether or not this upstream is active and ready for requests. */
		is_active?: boolean;
		/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
		mode?: 'Proxy Only' | 'Cache and Proxy' | 'Cache Only';
		/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
		name: string;
		/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
		priority?: number;
		/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
		upstream_url: string;
		/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
		verify_ssl?: boolean;
	};
	'upstreams.composer.delete': {
		owner: string;
		identifier: string;
		slug_perm: string;
	};
	'upstreams.composer.get': {
		owner: string;
		identifier: string;
		slug_perm: string;
	};
	'upstreams.composer.list': {
		owner: string;
		identifier: string;
		/** A page number within the paginated result set. */
		page?: number;
		/** Number of results to return per page. */
		page_size?: number;
	};
	'upstreams.composer.replace': {
		owner: string;
		identifier: string;
		slug_perm: string;
		/** The authentication mode to use when accessing this upstream. */
		auth_mode?: 'None' | 'Username and Password';
		/** Secret to provide with requests to upstream. */
		auth_secret?: string | null;
		/** Username to provide with requests to upstream. */
		auth_username?: string | null;
		/** The key for extra header #1 to send to upstream. */
		extra_header_1?: string | null;
		/** The key for extra header #2 to send to upstream. */
		extra_header_2?: string | null;
		/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_1?: string | null;
		/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_2?: string | null;
		/** Whether or not this upstream is active and ready for requests. */
		is_active?: boolean;
		/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
		mode?: 'Proxy Only' | 'Cache and Proxy' | 'Cache Only';
		/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
		name: string;
		/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
		priority?: number;
		/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
		upstream_url: string;
		/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
		verify_ssl?: boolean;
	};
	'upstreams.composer.update': {
		owner: string;
		identifier: string;
		slug_perm: string;
		/** The authentication mode to use when accessing this upstream. */
		auth_mode?: 'None' | 'Username and Password';
		/** Secret to provide with requests to upstream. */
		auth_secret?: string | null;
		/** Username to provide with requests to upstream. */
		auth_username?: string | null;
		/** The key for extra header #1 to send to upstream. */
		extra_header_1?: string | null;
		/** The key for extra header #2 to send to upstream. */
		extra_header_2?: string | null;
		/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_1?: string | null;
		/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_2?: string | null;
		/** Whether or not this upstream is active and ready for requests. */
		is_active?: boolean;
		/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
		mode?: 'Proxy Only' | 'Cache and Proxy' | 'Cache Only';
		/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
		name?: string;
		/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
		priority?: number;
		/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
		upstream_url?: string;
		/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
		verify_ssl?: boolean;
	};
	'upstreams.conda.create': {
		owner: string;
		identifier: string;
		/** The authentication mode to use when accessing this upstream. */
		auth_mode?: 'None' | 'Username and Password';
		/** Secret to provide with requests to upstream. */
		auth_secret?: string | null;
		/** Username to provide with requests to upstream. */
		auth_username?: string | null;
		/** The key for extra header #1 to send to upstream. */
		extra_header_1?: string | null;
		/** The key for extra header #2 to send to upstream. */
		extra_header_2?: string | null;
		/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_1?: string | null;
		/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_2?: string | null;
		/** Whether or not this upstream is active and ready for requests. */
		is_active?: boolean;
		/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
		mode?: 'Proxy Only' | 'Cache and Proxy' | 'Cache Only';
		/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
		name: string;
		/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
		priority?: number;
		/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
		upstream_url: string;
		/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
		verify_ssl?: boolean;
	};
	'upstreams.conda.delete': {
		owner: string;
		identifier: string;
		slug_perm: string;
	};
	'upstreams.conda.get': {
		owner: string;
		identifier: string;
		slug_perm: string;
	};
	'upstreams.conda.list': {
		owner: string;
		identifier: string;
		/** A page number within the paginated result set. */
		page?: number;
		/** Number of results to return per page. */
		page_size?: number;
	};
	'upstreams.conda.replace': {
		owner: string;
		identifier: string;
		slug_perm: string;
		/** The authentication mode to use when accessing this upstream. */
		auth_mode?: 'None' | 'Username and Password';
		/** Secret to provide with requests to upstream. */
		auth_secret?: string | null;
		/** Username to provide with requests to upstream. */
		auth_username?: string | null;
		/** The key for extra header #1 to send to upstream. */
		extra_header_1?: string | null;
		/** The key for extra header #2 to send to upstream. */
		extra_header_2?: string | null;
		/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_1?: string | null;
		/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_2?: string | null;
		/** Whether or not this upstream is active and ready for requests. */
		is_active?: boolean;
		/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
		mode?: 'Proxy Only' | 'Cache and Proxy' | 'Cache Only';
		/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
		name: string;
		/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
		priority?: number;
		/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
		upstream_url: string;
		/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
		verify_ssl?: boolean;
	};
	'upstreams.conda.update': {
		owner: string;
		identifier: string;
		slug_perm: string;
		/** The authentication mode to use when accessing this upstream. */
		auth_mode?: 'None' | 'Username and Password';
		/** Secret to provide with requests to upstream. */
		auth_secret?: string | null;
		/** Username to provide with requests to upstream. */
		auth_username?: string | null;
		/** The key for extra header #1 to send to upstream. */
		extra_header_1?: string | null;
		/** The key for extra header #2 to send to upstream. */
		extra_header_2?: string | null;
		/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_1?: string | null;
		/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_2?: string | null;
		/** Whether or not this upstream is active and ready for requests. */
		is_active?: boolean;
		/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
		mode?: 'Proxy Only' | 'Cache and Proxy' | 'Cache Only';
		/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
		name?: string;
		/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
		priority?: number;
		/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
		upstream_url?: string;
		/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
		verify_ssl?: boolean;
	};
	'upstreams.cran.create': {
		owner: string;
		identifier: string;
		/** The authentication mode to use when accessing this upstream. */
		auth_mode?: 'None' | 'Username and Password';
		/** Secret to provide with requests to upstream. */
		auth_secret?: string | null;
		/** Username to provide with requests to upstream. */
		auth_username?: string | null;
		/** The key for extra header #1 to send to upstream. */
		extra_header_1?: string | null;
		/** The key for extra header #2 to send to upstream. */
		extra_header_2?: string | null;
		/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_1?: string | null;
		/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_2?: string | null;
		/** Whether or not this upstream is active and ready for requests. */
		is_active?: boolean;
		/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
		mode?: 'Proxy Only' | 'Cache and Proxy' | 'Cache Only';
		/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
		name: string;
		/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
		priority?: number;
		/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
		upstream_url: string;
		/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
		verify_ssl?: boolean;
	};
	'upstreams.cran.delete': {
		owner: string;
		identifier: string;
		slug_perm: string;
	};
	'upstreams.cran.get': {
		owner: string;
		identifier: string;
		slug_perm: string;
	};
	'upstreams.cran.list': {
		owner: string;
		identifier: string;
		/** A page number within the paginated result set. */
		page?: number;
		/** Number of results to return per page. */
		page_size?: number;
	};
	'upstreams.cran.replace': {
		owner: string;
		identifier: string;
		slug_perm: string;
		/** The authentication mode to use when accessing this upstream. */
		auth_mode?: 'None' | 'Username and Password';
		/** Secret to provide with requests to upstream. */
		auth_secret?: string | null;
		/** Username to provide with requests to upstream. */
		auth_username?: string | null;
		/** The key for extra header #1 to send to upstream. */
		extra_header_1?: string | null;
		/** The key for extra header #2 to send to upstream. */
		extra_header_2?: string | null;
		/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_1?: string | null;
		/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_2?: string | null;
		/** Whether or not this upstream is active and ready for requests. */
		is_active?: boolean;
		/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
		mode?: 'Proxy Only' | 'Cache and Proxy' | 'Cache Only';
		/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
		name: string;
		/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
		priority?: number;
		/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
		upstream_url: string;
		/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
		verify_ssl?: boolean;
	};
	'upstreams.cran.update': {
		owner: string;
		identifier: string;
		slug_perm: string;
		/** The authentication mode to use when accessing this upstream. */
		auth_mode?: 'None' | 'Username and Password';
		/** Secret to provide with requests to upstream. */
		auth_secret?: string | null;
		/** Username to provide with requests to upstream. */
		auth_username?: string | null;
		/** The key for extra header #1 to send to upstream. */
		extra_header_1?: string | null;
		/** The key for extra header #2 to send to upstream. */
		extra_header_2?: string | null;
		/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_1?: string | null;
		/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_2?: string | null;
		/** Whether or not this upstream is active and ready for requests. */
		is_active?: boolean;
		/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
		mode?: 'Proxy Only' | 'Cache and Proxy' | 'Cache Only';
		/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
		name?: string;
		/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
		priority?: number;
		/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
		upstream_url?: string;
		/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
		verify_ssl?: boolean;
	};
	'upstreams.dart.create': {
		owner: string;
		identifier: string;
		/** The authentication mode to use when accessing this upstream. */
		auth_mode?: 'None' | 'Username and Password';
		/** Secret to provide with requests to upstream. */
		auth_secret?: string | null;
		/** Username to provide with requests to upstream. */
		auth_username?: string | null;
		/** The key for extra header #1 to send to upstream. */
		extra_header_1?: string | null;
		/** The key for extra header #2 to send to upstream. */
		extra_header_2?: string | null;
		/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_1?: string | null;
		/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_2?: string | null;
		/** Whether or not this upstream is active and ready for requests. */
		is_active?: boolean;
		/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
		mode?: 'Proxy Only' | 'Cache and Proxy' | 'Cache Only';
		/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
		name: string;
		/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
		priority?: number;
		/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
		upstream_url: string;
		/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
		verify_ssl?: boolean;
	};
	'upstreams.dart.delete': {
		owner: string;
		identifier: string;
		slug_perm: string;
	};
	'upstreams.dart.get': {
		owner: string;
		identifier: string;
		slug_perm: string;
	};
	'upstreams.dart.list': {
		owner: string;
		identifier: string;
		/** A page number within the paginated result set. */
		page?: number;
		/** Number of results to return per page. */
		page_size?: number;
	};
	'upstreams.dart.replace': {
		owner: string;
		identifier: string;
		slug_perm: string;
		/** The authentication mode to use when accessing this upstream. */
		auth_mode?: 'None' | 'Username and Password';
		/** Secret to provide with requests to upstream. */
		auth_secret?: string | null;
		/** Username to provide with requests to upstream. */
		auth_username?: string | null;
		/** The key for extra header #1 to send to upstream. */
		extra_header_1?: string | null;
		/** The key for extra header #2 to send to upstream. */
		extra_header_2?: string | null;
		/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_1?: string | null;
		/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_2?: string | null;
		/** Whether or not this upstream is active and ready for requests. */
		is_active?: boolean;
		/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
		mode?: 'Proxy Only' | 'Cache and Proxy' | 'Cache Only';
		/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
		name: string;
		/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
		priority?: number;
		/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
		upstream_url: string;
		/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
		verify_ssl?: boolean;
	};
	'upstreams.dart.update': {
		owner: string;
		identifier: string;
		slug_perm: string;
		/** The authentication mode to use when accessing this upstream. */
		auth_mode?: 'None' | 'Username and Password';
		/** Secret to provide with requests to upstream. */
		auth_secret?: string | null;
		/** Username to provide with requests to upstream. */
		auth_username?: string | null;
		/** The key for extra header #1 to send to upstream. */
		extra_header_1?: string | null;
		/** The key for extra header #2 to send to upstream. */
		extra_header_2?: string | null;
		/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_1?: string | null;
		/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_2?: string | null;
		/** Whether or not this upstream is active and ready for requests. */
		is_active?: boolean;
		/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
		mode?: 'Proxy Only' | 'Cache and Proxy' | 'Cache Only';
		/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
		name?: string;
		/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
		priority?: number;
		/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
		upstream_url?: string;
		/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
		verify_ssl?: boolean;
	};
	'upstreams.deb.create': {
		owner: string;
		identifier: string;
		/** The authentication mode to use when accessing this upstream. */
		auth_mode?: 'None' | 'Username and Password';
		/** Secret to provide with requests to upstream. */
		auth_secret?: string | null;
		/** Username to provide with requests to upstream. */
		auth_username?: string | null;
		/** The component to fetch from the upstream */
		component?: string;
		/** The distribution version that packages found on this upstream could be associated with. */
		distro_versions: Array<string>;
		/** The key for extra header #1 to send to upstream. */
		extra_header_1?: string | null;
		/** The key for extra header #2 to send to upstream. */
		extra_header_2?: string | null;
		/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_1?: string | null;
		/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_2?: string | null;
		/** A public GPG key to associate with packages found on this upstream. When using the Cloudsmith setup script, this GPG key will be automatically imported on your deployment machines to allow upstream packages to validate and install. */
		gpg_key_inline?: string | null;
		/** When provided, Cloudsmith will fetch, validate, and associate a public GPG key found at the provided URL. When using the Cloudsmith setup script, this GPG key will be automatically imported on your deployment machines to allow upstream packages to validate and install. */
		gpg_key_url?: string | null;
		/** The GPG signature verification mode for this upstream. */
		gpg_verification?: 'Allow All' | 'Warn on Invalid' | 'Reject Invalid';
		/** When true, source packages will be available from this upstream. */
		include_sources?: boolean;
		/** Whether or not this upstream is active and ready for requests. */
		is_active?: boolean;
		/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
		mode?: 'Proxy Only' | 'Cache and Proxy' | 'Cache Only';
		/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
		name: string;
		/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
		priority?: number;
		/** The distribution to fetch from the upstream */
		upstream_distribution?: string | null;
		/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
		upstream_url: string;
		/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
		verify_ssl?: boolean;
	};
	'upstreams.deb.delete': {
		owner: string;
		identifier: string;
		slug_perm: string;
	};
	'upstreams.deb.get': {
		owner: string;
		identifier: string;
		slug_perm: string;
	};
	'upstreams.deb.list': {
		owner: string;
		identifier: string;
		/** A page number within the paginated result set. */
		page?: number;
		/** Number of results to return per page. */
		page_size?: number;
	};
	'upstreams.deb.replace': {
		owner: string;
		identifier: string;
		slug_perm: string;
		/** The authentication mode to use when accessing this upstream. */
		auth_mode?: 'None' | 'Username and Password';
		/** Secret to provide with requests to upstream. */
		auth_secret?: string | null;
		/** Username to provide with requests to upstream. */
		auth_username?: string | null;
		/** The component to fetch from the upstream */
		component?: string;
		/** The distribution version that packages found on this upstream could be associated with. */
		distro_versions: Array<string>;
		/** The key for extra header #1 to send to upstream. */
		extra_header_1?: string | null;
		/** The key for extra header #2 to send to upstream. */
		extra_header_2?: string | null;
		/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_1?: string | null;
		/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_2?: string | null;
		/** A public GPG key to associate with packages found on this upstream. When using the Cloudsmith setup script, this GPG key will be automatically imported on your deployment machines to allow upstream packages to validate and install. */
		gpg_key_inline?: string | null;
		/** When provided, Cloudsmith will fetch, validate, and associate a public GPG key found at the provided URL. When using the Cloudsmith setup script, this GPG key will be automatically imported on your deployment machines to allow upstream packages to validate and install. */
		gpg_key_url?: string | null;
		/** The GPG signature verification mode for this upstream. */
		gpg_verification?: 'Allow All' | 'Warn on Invalid' | 'Reject Invalid';
		/** When true, source packages will be available from this upstream. */
		include_sources?: boolean;
		/** Whether or not this upstream is active and ready for requests. */
		is_active?: boolean;
		/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
		mode?: 'Proxy Only' | 'Cache and Proxy' | 'Cache Only';
		/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
		name: string;
		/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
		priority?: number;
		/** The distribution to fetch from the upstream */
		upstream_distribution?: string | null;
		/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
		upstream_url: string;
		/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
		verify_ssl?: boolean;
	};
	'upstreams.deb.update': {
		owner: string;
		identifier: string;
		slug_perm: string;
		/** The authentication mode to use when accessing this upstream. */
		auth_mode?: 'None' | 'Username and Password';
		/** Secret to provide with requests to upstream. */
		auth_secret?: string | null;
		/** Username to provide with requests to upstream. */
		auth_username?: string | null;
		/** The component to fetch from the upstream */
		component?: string;
		/** The distribution version that packages found on this upstream could be associated with. */
		distro_versions?: Array<string>;
		/** The key for extra header #1 to send to upstream. */
		extra_header_1?: string | null;
		/** The key for extra header #2 to send to upstream. */
		extra_header_2?: string | null;
		/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_1?: string | null;
		/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_2?: string | null;
		/** A public GPG key to associate with packages found on this upstream. When using the Cloudsmith setup script, this GPG key will be automatically imported on your deployment machines to allow upstream packages to validate and install. */
		gpg_key_inline?: string | null;
		/** When provided, Cloudsmith will fetch, validate, and associate a public GPG key found at the provided URL. When using the Cloudsmith setup script, this GPG key will be automatically imported on your deployment machines to allow upstream packages to validate and install. */
		gpg_key_url?: string | null;
		/** The GPG signature verification mode for this upstream. */
		gpg_verification?: 'Allow All' | 'Warn on Invalid' | 'Reject Invalid';
		/** When true, source packages will be available from this upstream. */
		include_sources?: boolean;
		/** Whether or not this upstream is active and ready for requests. */
		is_active?: boolean;
		/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
		mode?: 'Proxy Only' | 'Cache and Proxy' | 'Cache Only';
		/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
		name?: string;
		/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
		priority?: number;
		/** The distribution to fetch from the upstream */
		upstream_distribution?: string | null;
		/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
		upstream_url?: string;
		/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
		verify_ssl?: boolean;
	};
	'upstreams.docker.create': {
		owner: string;
		identifier: string;
		/** X.509 Certificate to use for mTLS authentication against the upstream */
		auth_certificate?: string;
		/** Certificate key to use for mTLS authentication against the upstream */
		auth_certificate_key?: string;
		/** The authentication mode to use when accessing this upstream. */
		auth_mode?: 'None' | 'Username and Password' | 'Certificate and Key';
		/** Secret to provide with requests to upstream. */
		auth_secret?: string | null;
		/** Username to provide with requests to upstream. */
		auth_username?: string | null;
		/** The key for extra header #1 to send to upstream. */
		extra_header_1?: string | null;
		/** The key for extra header #2 to send to upstream. */
		extra_header_2?: string | null;
		/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_1?: string | null;
		/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_2?: string | null;
		/** Whether or not this upstream is active and ready for requests. */
		is_active?: boolean;
		/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
		mode?: 'Proxy Only' | 'Cache and Proxy' | 'Cache Only';
		/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
		name: string;
		/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
		priority?: number;
		/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
		upstream_url: string;
		/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
		verify_ssl?: boolean;
	};
	'upstreams.docker.delete': {
		owner: string;
		identifier: string;
		slug_perm: string;
	};
	'upstreams.docker.get': {
		owner: string;
		identifier: string;
		slug_perm: string;
	};
	'upstreams.docker.list': {
		owner: string;
		identifier: string;
		/** A page number within the paginated result set. */
		page?: number;
		/** Number of results to return per page. */
		page_size?: number;
	};
	'upstreams.docker.replace': {
		owner: string;
		identifier: string;
		slug_perm: string;
		/** X.509 Certificate to use for mTLS authentication against the upstream */
		auth_certificate?: string;
		/** Certificate key to use for mTLS authentication against the upstream */
		auth_certificate_key?: string;
		/** The authentication mode to use when accessing this upstream. */
		auth_mode?: 'None' | 'Username and Password' | 'Certificate and Key';
		/** Secret to provide with requests to upstream. */
		auth_secret?: string | null;
		/** Username to provide with requests to upstream. */
		auth_username?: string | null;
		/** The key for extra header #1 to send to upstream. */
		extra_header_1?: string | null;
		/** The key for extra header #2 to send to upstream. */
		extra_header_2?: string | null;
		/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_1?: string | null;
		/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_2?: string | null;
		/** Whether or not this upstream is active and ready for requests. */
		is_active?: boolean;
		/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
		mode?: 'Proxy Only' | 'Cache and Proxy' | 'Cache Only';
		/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
		name: string;
		/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
		priority?: number;
		/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
		upstream_url: string;
		/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
		verify_ssl?: boolean;
	};
	'upstreams.docker.update': {
		owner: string;
		identifier: string;
		slug_perm: string;
		/** X.509 Certificate to use for mTLS authentication against the upstream */
		auth_certificate?: string;
		/** Certificate key to use for mTLS authentication against the upstream */
		auth_certificate_key?: string;
		/** The authentication mode to use when accessing this upstream. */
		auth_mode?: 'None' | 'Username and Password' | 'Certificate and Key';
		/** Secret to provide with requests to upstream. */
		auth_secret?: string | null;
		/** Username to provide with requests to upstream. */
		auth_username?: string | null;
		/** The key for extra header #1 to send to upstream. */
		extra_header_1?: string | null;
		/** The key for extra header #2 to send to upstream. */
		extra_header_2?: string | null;
		/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_1?: string | null;
		/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_2?: string | null;
		/** Whether or not this upstream is active and ready for requests. */
		is_active?: boolean;
		/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
		mode?: 'Proxy Only' | 'Cache and Proxy' | 'Cache Only';
		/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
		name?: string;
		/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
		priority?: number;
		/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
		upstream_url?: string;
		/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
		verify_ssl?: boolean;
	};
	'upstreams.generic.create': {
		owner: string;
		identifier: string;
		/** The authentication mode to use when accessing this upstream. */
		auth_mode?: 'None' | 'Username and Password' | 'Token';
		/** Secret to provide with requests to upstream. */
		auth_secret?: string | null;
		/** Username to provide with requests to upstream. */
		auth_username?: string | null;
		/** The key for extra header #1 to send to upstream. */
		extra_header_1?: string | null;
		/** The key for extra header #2 to send to upstream. */
		extra_header_2?: string | null;
		/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_1?: string | null;
		/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_2?: string | null;
		/** Whether or not this upstream is active and ready for requests. */
		is_active?: boolean;
		/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
		mode?: 'Proxy Only' | 'Cache and Proxy' | 'Cache Only';
		/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
		name: string;
		/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
		priority?: number;
		/** A unique prefix used to distinguish this upstream source within the repository. Generic upstreams can represent entirely different file servers, and we do not attempt to blend them. The prefix ensures each source remains separate, and requests including this prefix are routed to the correct… */
		upstream_prefix?: string;
		/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
		upstream_url: string;
		/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
		verify_ssl?: boolean;
	};
	'upstreams.generic.delete': {
		owner: string;
		identifier: string;
		slug_perm: string;
	};
	'upstreams.generic.get': {
		owner: string;
		identifier: string;
		slug_perm: string;
	};
	'upstreams.generic.list': {
		owner: string;
		identifier: string;
		/** A page number within the paginated result set. */
		page?: number;
		/** Number of results to return per page. */
		page_size?: number;
	};
	'upstreams.generic.replace': {
		owner: string;
		identifier: string;
		slug_perm: string;
		/** The authentication mode to use when accessing this upstream. */
		auth_mode?: 'None' | 'Username and Password' | 'Token';
		/** Secret to provide with requests to upstream. */
		auth_secret?: string | null;
		/** Username to provide with requests to upstream. */
		auth_username?: string | null;
		/** The key for extra header #1 to send to upstream. */
		extra_header_1?: string | null;
		/** The key for extra header #2 to send to upstream. */
		extra_header_2?: string | null;
		/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_1?: string | null;
		/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_2?: string | null;
		/** Whether or not this upstream is active and ready for requests. */
		is_active?: boolean;
		/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
		mode?: 'Proxy Only' | 'Cache and Proxy' | 'Cache Only';
		/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
		name: string;
		/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
		priority?: number;
		/** A unique prefix used to distinguish this upstream source within the repository. Generic upstreams can represent entirely different file servers, and we do not attempt to blend them. The prefix ensures each source remains separate, and requests including this prefix are routed to the correct… */
		upstream_prefix?: string;
		/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
		upstream_url: string;
		/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
		verify_ssl?: boolean;
	};
	'upstreams.generic.update': {
		owner: string;
		identifier: string;
		slug_perm: string;
		/** The authentication mode to use when accessing this upstream. */
		auth_mode?: 'None' | 'Username and Password' | 'Token';
		/** Secret to provide with requests to upstream. */
		auth_secret?: string | null;
		/** Username to provide with requests to upstream. */
		auth_username?: string | null;
		/** The key for extra header #1 to send to upstream. */
		extra_header_1?: string | null;
		/** The key for extra header #2 to send to upstream. */
		extra_header_2?: string | null;
		/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_1?: string | null;
		/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_2?: string | null;
		/** Whether or not this upstream is active and ready for requests. */
		is_active?: boolean;
		/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
		mode?: 'Proxy Only' | 'Cache and Proxy' | 'Cache Only';
		/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
		name?: string;
		/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
		priority?: number;
		/** A unique prefix used to distinguish this upstream source within the repository. Generic upstreams can represent entirely different file servers, and we do not attempt to blend them. The prefix ensures each source remains separate, and requests including this prefix are routed to the correct… */
		upstream_prefix?: string;
		/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
		upstream_url?: string;
		/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
		verify_ssl?: boolean;
	};
	'upstreams.go.create': {
		owner: string;
		identifier: string;
		/** The authentication mode to use when accessing this upstream. */
		auth_mode?: 'None' | 'Username and Password';
		/** Secret to provide with requests to upstream. */
		auth_secret?: string | null;
		/** Username to provide with requests to upstream. */
		auth_username?: string | null;
		/** The key for extra header #1 to send to upstream. */
		extra_header_1?: string | null;
		/** The key for extra header #2 to send to upstream. */
		extra_header_2?: string | null;
		/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_1?: string | null;
		/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_2?: string | null;
		/** Whether or not this upstream is active and ready for requests. */
		is_active?: boolean;
		/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
		mode?: 'Proxy Only' | 'Cache and Proxy' | 'Cache Only';
		/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
		name: string;
		/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
		priority?: number;
		/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
		upstream_url: string;
		/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
		verify_ssl?: boolean;
	};
	'upstreams.go.delete': {
		owner: string;
		identifier: string;
		slug_perm: string;
	};
	'upstreams.go.get': {
		owner: string;
		identifier: string;
		slug_perm: string;
	};
	'upstreams.go.list': {
		owner: string;
		identifier: string;
		/** A page number within the paginated result set. */
		page?: number;
		/** Number of results to return per page. */
		page_size?: number;
	};
	'upstreams.go.replace': {
		owner: string;
		identifier: string;
		slug_perm: string;
		/** The authentication mode to use when accessing this upstream. */
		auth_mode?: 'None' | 'Username and Password';
		/** Secret to provide with requests to upstream. */
		auth_secret?: string | null;
		/** Username to provide with requests to upstream. */
		auth_username?: string | null;
		/** The key for extra header #1 to send to upstream. */
		extra_header_1?: string | null;
		/** The key for extra header #2 to send to upstream. */
		extra_header_2?: string | null;
		/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_1?: string | null;
		/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_2?: string | null;
		/** Whether or not this upstream is active and ready for requests. */
		is_active?: boolean;
		/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
		mode?: 'Proxy Only' | 'Cache and Proxy' | 'Cache Only';
		/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
		name: string;
		/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
		priority?: number;
		/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
		upstream_url: string;
		/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
		verify_ssl?: boolean;
	};
	'upstreams.go.update': {
		owner: string;
		identifier: string;
		slug_perm: string;
		/** The authentication mode to use when accessing this upstream. */
		auth_mode?: 'None' | 'Username and Password';
		/** Secret to provide with requests to upstream. */
		auth_secret?: string | null;
		/** Username to provide with requests to upstream. */
		auth_username?: string | null;
		/** The key for extra header #1 to send to upstream. */
		extra_header_1?: string | null;
		/** The key for extra header #2 to send to upstream. */
		extra_header_2?: string | null;
		/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_1?: string | null;
		/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_2?: string | null;
		/** Whether or not this upstream is active and ready for requests. */
		is_active?: boolean;
		/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
		mode?: 'Proxy Only' | 'Cache and Proxy' | 'Cache Only';
		/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
		name?: string;
		/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
		priority?: number;
		/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
		upstream_url?: string;
		/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
		verify_ssl?: boolean;
	};
	'upstreams.helm.create': {
		owner: string;
		identifier: string;
		/** The authentication mode to use when accessing this upstream. */
		auth_mode?: 'None' | 'Username and Password';
		/** Secret to provide with requests to upstream. */
		auth_secret?: string | null;
		/** Username to provide with requests to upstream. */
		auth_username?: string | null;
		/** The key for extra header #1 to send to upstream. */
		extra_header_1?: string | null;
		/** The key for extra header #2 to send to upstream. */
		extra_header_2?: string | null;
		/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_1?: string | null;
		/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_2?: string | null;
		/** Whether or not this upstream is active and ready for requests. */
		is_active?: boolean;
		/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
		mode?: 'Proxy Only' | 'Cache and Proxy' | 'Cache Only';
		/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
		name: string;
		/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
		priority?: number;
		/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
		upstream_url: string;
		/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
		verify_ssl?: boolean;
	};
	'upstreams.helm.delete': {
		owner: string;
		identifier: string;
		slug_perm: string;
	};
	'upstreams.helm.get': {
		owner: string;
		identifier: string;
		slug_perm: string;
	};
	'upstreams.helm.list': {
		owner: string;
		identifier: string;
		/** A page number within the paginated result set. */
		page?: number;
		/** Number of results to return per page. */
		page_size?: number;
	};
	'upstreams.helm.replace': {
		owner: string;
		identifier: string;
		slug_perm: string;
		/** The authentication mode to use when accessing this upstream. */
		auth_mode?: 'None' | 'Username and Password';
		/** Secret to provide with requests to upstream. */
		auth_secret?: string | null;
		/** Username to provide with requests to upstream. */
		auth_username?: string | null;
		/** The key for extra header #1 to send to upstream. */
		extra_header_1?: string | null;
		/** The key for extra header #2 to send to upstream. */
		extra_header_2?: string | null;
		/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_1?: string | null;
		/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_2?: string | null;
		/** Whether or not this upstream is active and ready for requests. */
		is_active?: boolean;
		/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
		mode?: 'Proxy Only' | 'Cache and Proxy' | 'Cache Only';
		/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
		name: string;
		/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
		priority?: number;
		/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
		upstream_url: string;
		/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
		verify_ssl?: boolean;
	};
	'upstreams.helm.update': {
		owner: string;
		identifier: string;
		slug_perm: string;
		/** The authentication mode to use when accessing this upstream. */
		auth_mode?: 'None' | 'Username and Password';
		/** Secret to provide with requests to upstream. */
		auth_secret?: string | null;
		/** Username to provide with requests to upstream. */
		auth_username?: string | null;
		/** The key for extra header #1 to send to upstream. */
		extra_header_1?: string | null;
		/** The key for extra header #2 to send to upstream. */
		extra_header_2?: string | null;
		/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_1?: string | null;
		/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_2?: string | null;
		/** Whether or not this upstream is active and ready for requests. */
		is_active?: boolean;
		/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
		mode?: 'Proxy Only' | 'Cache and Proxy' | 'Cache Only';
		/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
		name?: string;
		/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
		priority?: number;
		/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
		upstream_url?: string;
		/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
		verify_ssl?: boolean;
	};
	'upstreams.hex.create': {
		owner: string;
		identifier: string;
		/** The authentication mode to use when accessing this upstream. */
		auth_mode?: 'None' | 'Username and Password';
		/** Secret to provide with requests to upstream. */
		auth_secret?: string | null;
		/** Username to provide with requests to upstream. */
		auth_username?: string | null;
		/** The key for extra header #1 to send to upstream. */
		extra_header_1?: string | null;
		/** The key for extra header #2 to send to upstream. */
		extra_header_2?: string | null;
		/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_1?: string | null;
		/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_2?: string | null;
		/** Whether or not this upstream is active and ready for requests. */
		is_active?: boolean;
		/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
		mode?: 'Proxy Only' | 'Cache and Proxy' | 'Cache Only';
		/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
		name: string;
		/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
		priority?: number;
		/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
		upstream_url: string;
		/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
		verify_ssl?: boolean;
	};
	'upstreams.hex.delete': {
		owner: string;
		identifier: string;
		slug_perm: string;
	};
	'upstreams.hex.get': {
		owner: string;
		identifier: string;
		slug_perm: string;
	};
	'upstreams.hex.list': {
		owner: string;
		identifier: string;
		/** A page number within the paginated result set. */
		page?: number;
		/** Number of results to return per page. */
		page_size?: number;
	};
	'upstreams.hex.replace': {
		owner: string;
		identifier: string;
		slug_perm: string;
		/** The authentication mode to use when accessing this upstream. */
		auth_mode?: 'None' | 'Username and Password';
		/** Secret to provide with requests to upstream. */
		auth_secret?: string | null;
		/** Username to provide with requests to upstream. */
		auth_username?: string | null;
		/** The key for extra header #1 to send to upstream. */
		extra_header_1?: string | null;
		/** The key for extra header #2 to send to upstream. */
		extra_header_2?: string | null;
		/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_1?: string | null;
		/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_2?: string | null;
		/** Whether or not this upstream is active and ready for requests. */
		is_active?: boolean;
		/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
		mode?: 'Proxy Only' | 'Cache and Proxy' | 'Cache Only';
		/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
		name: string;
		/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
		priority?: number;
		/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
		upstream_url: string;
		/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
		verify_ssl?: boolean;
	};
	'upstreams.hex.update': {
		owner: string;
		identifier: string;
		slug_perm: string;
		/** The authentication mode to use when accessing this upstream. */
		auth_mode?: 'None' | 'Username and Password';
		/** Secret to provide with requests to upstream. */
		auth_secret?: string | null;
		/** Username to provide with requests to upstream. */
		auth_username?: string | null;
		/** The key for extra header #1 to send to upstream. */
		extra_header_1?: string | null;
		/** The key for extra header #2 to send to upstream. */
		extra_header_2?: string | null;
		/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_1?: string | null;
		/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_2?: string | null;
		/** Whether or not this upstream is active and ready for requests. */
		is_active?: boolean;
		/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
		mode?: 'Proxy Only' | 'Cache and Proxy' | 'Cache Only';
		/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
		name?: string;
		/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
		priority?: number;
		/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
		upstream_url?: string;
		/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
		verify_ssl?: boolean;
	};
	'upstreams.huggingface.create': {
		owner: string;
		identifier: string;
		/** The authentication mode to use when accessing this upstream. */
		auth_mode?: 'None' | 'Token';
		/** Secret to provide with requests to upstream. */
		auth_secret?: string | null;
		/** Username to provide with requests to upstream. */
		auth_username?: string | null;
		/** The key for extra header #1 to send to upstream. */
		extra_header_1?: string | null;
		/** The key for extra header #2 to send to upstream. */
		extra_header_2?: string | null;
		/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_1?: string | null;
		/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_2?: string | null;
		/** Whether or not this upstream is active and ready for requests. */
		is_active?: boolean;
		/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
		mode?: 'Proxy Only' | 'Cache and Proxy' | 'Cache Only';
		/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
		name: string;
		/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
		priority?: number;
		/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
		upstream_url: string;
		/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
		verify_ssl?: boolean;
	};
	'upstreams.huggingface.delete': {
		owner: string;
		identifier: string;
		slug_perm: string;
	};
	'upstreams.huggingface.get': {
		owner: string;
		identifier: string;
		slug_perm: string;
	};
	'upstreams.huggingface.list': {
		owner: string;
		identifier: string;
		/** A page number within the paginated result set. */
		page?: number;
		/** Number of results to return per page. */
		page_size?: number;
	};
	'upstreams.huggingface.replace': {
		owner: string;
		identifier: string;
		slug_perm: string;
		/** The authentication mode to use when accessing this upstream. */
		auth_mode?: 'None' | 'Token';
		/** Secret to provide with requests to upstream. */
		auth_secret?: string | null;
		/** Username to provide with requests to upstream. */
		auth_username?: string | null;
		/** The key for extra header #1 to send to upstream. */
		extra_header_1?: string | null;
		/** The key for extra header #2 to send to upstream. */
		extra_header_2?: string | null;
		/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_1?: string | null;
		/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_2?: string | null;
		/** Whether or not this upstream is active and ready for requests. */
		is_active?: boolean;
		/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
		mode?: 'Proxy Only' | 'Cache and Proxy' | 'Cache Only';
		/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
		name: string;
		/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
		priority?: number;
		/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
		upstream_url: string;
		/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
		verify_ssl?: boolean;
	};
	'upstreams.huggingface.update': {
		owner: string;
		identifier: string;
		slug_perm: string;
		/** The authentication mode to use when accessing this upstream. */
		auth_mode?: 'None' | 'Token';
		/** Secret to provide with requests to upstream. */
		auth_secret?: string | null;
		/** Username to provide with requests to upstream. */
		auth_username?: string | null;
		/** The key for extra header #1 to send to upstream. */
		extra_header_1?: string | null;
		/** The key for extra header #2 to send to upstream. */
		extra_header_2?: string | null;
		/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_1?: string | null;
		/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_2?: string | null;
		/** Whether or not this upstream is active and ready for requests. */
		is_active?: boolean;
		/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
		mode?: 'Proxy Only' | 'Cache and Proxy' | 'Cache Only';
		/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
		name?: string;
		/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
		priority?: number;
		/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
		upstream_url?: string;
		/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
		verify_ssl?: boolean;
	};
	'upstreams.maven.create': {
		owner: string;
		identifier: string;
		/** The authentication mode to use when accessing this upstream. */
		auth_mode?: 'None' | 'Username and Password';
		/** Secret to provide with requests to upstream. */
		auth_secret?: string | null;
		/** Username to provide with requests to upstream. */
		auth_username?: string | null;
		/** The key for extra header #1 to send to upstream. */
		extra_header_1?: string | null;
		/** The key for extra header #2 to send to upstream. */
		extra_header_2?: string | null;
		/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_1?: string | null;
		/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_2?: string | null;
		/** A public GPG key to associate with packages found on this upstream. When using the Cloudsmith setup script, this GPG key will be automatically imported on your deployment machines to allow upstream packages to validate and install. */
		gpg_key_inline?: string | null;
		/** When provided, Cloudsmith will fetch, validate, and associate a public GPG key found at the provided URL. When using the Cloudsmith setup script, this GPG key will be automatically imported on your deployment machines to allow upstream packages to validate and install. */
		gpg_key_url?: string | null;
		/** The GPG signature verification mode for this upstream. */
		gpg_verification?: 'Allow All' | 'Warn on Invalid' | 'Reject Invalid';
		/** Whether or not this upstream is active and ready for requests. */
		is_active?: boolean;
		/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
		mode?: 'Proxy Only' | 'Cache and Proxy' | 'Cache Only';
		/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
		name: string;
		/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
		priority?: number;
		/** Trust level allows for control of the visibility of upstream artifacts to native package managers. Where supported by formats, the default level (untrusted) is recommended for all upstreams, and helps to safeguard against common dependency confusion attack vectors. */
		trust_level?: 'Trusted' | 'Untrusted';
		/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
		upstream_url: string;
		/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
		verify_ssl?: boolean;
	};
	'upstreams.maven.delete': {
		owner: string;
		identifier: string;
		slug_perm: string;
	};
	'upstreams.maven.get': {
		owner: string;
		identifier: string;
		slug_perm: string;
	};
	'upstreams.maven.list': {
		owner: string;
		identifier: string;
		/** A page number within the paginated result set. */
		page?: number;
		/** Number of results to return per page. */
		page_size?: number;
	};
	'upstreams.maven.replace': {
		owner: string;
		identifier: string;
		slug_perm: string;
		/** The authentication mode to use when accessing this upstream. */
		auth_mode?: 'None' | 'Username and Password';
		/** Secret to provide with requests to upstream. */
		auth_secret?: string | null;
		/** Username to provide with requests to upstream. */
		auth_username?: string | null;
		/** The key for extra header #1 to send to upstream. */
		extra_header_1?: string | null;
		/** The key for extra header #2 to send to upstream. */
		extra_header_2?: string | null;
		/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_1?: string | null;
		/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_2?: string | null;
		/** A public GPG key to associate with packages found on this upstream. When using the Cloudsmith setup script, this GPG key will be automatically imported on your deployment machines to allow upstream packages to validate and install. */
		gpg_key_inline?: string | null;
		/** When provided, Cloudsmith will fetch, validate, and associate a public GPG key found at the provided URL. When using the Cloudsmith setup script, this GPG key will be automatically imported on your deployment machines to allow upstream packages to validate and install. */
		gpg_key_url?: string | null;
		/** The GPG signature verification mode for this upstream. */
		gpg_verification?: 'Allow All' | 'Warn on Invalid' | 'Reject Invalid';
		/** Whether or not this upstream is active and ready for requests. */
		is_active?: boolean;
		/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
		mode?: 'Proxy Only' | 'Cache and Proxy' | 'Cache Only';
		/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
		name: string;
		/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
		priority?: number;
		/** Trust level allows for control of the visibility of upstream artifacts to native package managers. Where supported by formats, the default level (untrusted) is recommended for all upstreams, and helps to safeguard against common dependency confusion attack vectors. */
		trust_level?: 'Trusted' | 'Untrusted';
		/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
		upstream_url: string;
		/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
		verify_ssl?: boolean;
	};
	'upstreams.maven.update': {
		owner: string;
		identifier: string;
		slug_perm: string;
		/** The authentication mode to use when accessing this upstream. */
		auth_mode?: 'None' | 'Username and Password';
		/** Secret to provide with requests to upstream. */
		auth_secret?: string | null;
		/** Username to provide with requests to upstream. */
		auth_username?: string | null;
		/** The key for extra header #1 to send to upstream. */
		extra_header_1?: string | null;
		/** The key for extra header #2 to send to upstream. */
		extra_header_2?: string | null;
		/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_1?: string | null;
		/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_2?: string | null;
		/** A public GPG key to associate with packages found on this upstream. When using the Cloudsmith setup script, this GPG key will be automatically imported on your deployment machines to allow upstream packages to validate and install. */
		gpg_key_inline?: string | null;
		/** When provided, Cloudsmith will fetch, validate, and associate a public GPG key found at the provided URL. When using the Cloudsmith setup script, this GPG key will be automatically imported on your deployment machines to allow upstream packages to validate and install. */
		gpg_key_url?: string | null;
		/** The GPG signature verification mode for this upstream. */
		gpg_verification?: 'Allow All' | 'Warn on Invalid' | 'Reject Invalid';
		/** Whether or not this upstream is active and ready for requests. */
		is_active?: boolean;
		/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
		mode?: 'Proxy Only' | 'Cache and Proxy' | 'Cache Only';
		/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
		name?: string;
		/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
		priority?: number;
		/** Trust level allows for control of the visibility of upstream artifacts to native package managers. Where supported by formats, the default level (untrusted) is recommended for all upstreams, and helps to safeguard against common dependency confusion attack vectors. */
		trust_level?: 'Trusted' | 'Untrusted';
		/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
		upstream_url?: string;
		/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
		verify_ssl?: boolean;
	};
	'upstreams.nix.create': {
		owner: string;
		identifier: string;
		/** The authentication mode to use when accessing this upstream. */
		auth_mode?: 'None' | 'Username and Password';
		/** Secret to provide with requests to upstream. */
		auth_secret?: string | null;
		/** Username to provide with requests to upstream. */
		auth_username?: string | null;
		/** The key for extra header #1 to send to upstream. */
		extra_header_1?: string | null;
		/** The key for extra header #2 to send to upstream. */
		extra_header_2?: string | null;
		/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_1?: string | null;
		/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_2?: string | null;
		/** Whether or not this upstream is active and ready for requests. */
		is_active?: boolean;
		/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
		mode?: 'Proxy Only' | 'Cache and Proxy';
		/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
		name: string;
		/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
		priority?: number;
		/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
		upstream_url: string;
		/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
		verify_ssl?: boolean;
	};
	'upstreams.nix.delete': {
		owner: string;
		identifier: string;
		slug_perm: string;
	};
	'upstreams.nix.get': {
		owner: string;
		identifier: string;
		slug_perm: string;
	};
	'upstreams.nix.list': {
		owner: string;
		identifier: string;
		/** A page number within the paginated result set. */
		page?: number;
		/** Number of results to return per page. */
		page_size?: number;
	};
	'upstreams.nix.replace': {
		owner: string;
		identifier: string;
		slug_perm: string;
		/** The authentication mode to use when accessing this upstream. */
		auth_mode?: 'None' | 'Username and Password';
		/** Secret to provide with requests to upstream. */
		auth_secret?: string | null;
		/** Username to provide with requests to upstream. */
		auth_username?: string | null;
		/** The key for extra header #1 to send to upstream. */
		extra_header_1?: string | null;
		/** The key for extra header #2 to send to upstream. */
		extra_header_2?: string | null;
		/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_1?: string | null;
		/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_2?: string | null;
		/** Whether or not this upstream is active and ready for requests. */
		is_active?: boolean;
		/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
		mode?: 'Proxy Only' | 'Cache and Proxy';
		/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
		name: string;
		/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
		priority?: number;
		/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
		upstream_url: string;
		/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
		verify_ssl?: boolean;
	};
	'upstreams.nix.update': {
		owner: string;
		identifier: string;
		slug_perm: string;
		/** The authentication mode to use when accessing this upstream. */
		auth_mode?: 'None' | 'Username and Password';
		/** Secret to provide with requests to upstream. */
		auth_secret?: string | null;
		/** Username to provide with requests to upstream. */
		auth_username?: string | null;
		/** The key for extra header #1 to send to upstream. */
		extra_header_1?: string | null;
		/** The key for extra header #2 to send to upstream. */
		extra_header_2?: string | null;
		/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_1?: string | null;
		/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_2?: string | null;
		/** Whether or not this upstream is active and ready for requests. */
		is_active?: boolean;
		/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
		mode?: 'Proxy Only' | 'Cache and Proxy';
		/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
		name?: string;
		/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
		priority?: number;
		/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
		upstream_url?: string;
		/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
		verify_ssl?: boolean;
	};
	'upstreams.npm.create': {
		owner: string;
		identifier: string;
		/** The authentication mode to use when accessing this upstream. */
		auth_mode?: 'None' | 'Username and Password' | 'Token';
		/** Secret to provide with requests to upstream. */
		auth_secret?: string | null;
		/** Username to provide with requests to upstream. */
		auth_username?: string | null;
		/** The key for extra header #1 to send to upstream. */
		extra_header_1?: string | null;
		/** The key for extra header #2 to send to upstream. */
		extra_header_2?: string | null;
		/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_1?: string | null;
		/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_2?: string | null;
		/** Whether or not this upstream is active and ready for requests. */
		is_active?: boolean;
		/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
		mode?: 'Proxy Only' | 'Cache and Proxy' | 'Cache Only';
		/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
		name: string;
		/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
		priority?: number;
		/** Trust level allows for control of the visibility of upstream artifacts to native package managers. Where supported by formats, the default level (untrusted) is recommended for all upstreams, and helps to safeguard against common dependency confusion attack vectors. */
		trust_level?: 'Trusted' | 'Untrusted';
		/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
		upstream_url: string;
		/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
		verify_ssl?: boolean;
	};
	'upstreams.npm.delete': {
		owner: string;
		identifier: string;
		slug_perm: string;
	};
	'upstreams.npm.get': {
		owner: string;
		identifier: string;
		slug_perm: string;
	};
	'upstreams.npm.list': {
		owner: string;
		identifier: string;
		/** A page number within the paginated result set. */
		page?: number;
		/** Number of results to return per page. */
		page_size?: number;
	};
	'upstreams.npm.replace': {
		owner: string;
		identifier: string;
		slug_perm: string;
		/** The authentication mode to use when accessing this upstream. */
		auth_mode?: 'None' | 'Username and Password' | 'Token';
		/** Secret to provide with requests to upstream. */
		auth_secret?: string | null;
		/** Username to provide with requests to upstream. */
		auth_username?: string | null;
		/** The key for extra header #1 to send to upstream. */
		extra_header_1?: string | null;
		/** The key for extra header #2 to send to upstream. */
		extra_header_2?: string | null;
		/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_1?: string | null;
		/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_2?: string | null;
		/** Whether or not this upstream is active and ready for requests. */
		is_active?: boolean;
		/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
		mode?: 'Proxy Only' | 'Cache and Proxy' | 'Cache Only';
		/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
		name: string;
		/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
		priority?: number;
		/** Trust level allows for control of the visibility of upstream artifacts to native package managers. Where supported by formats, the default level (untrusted) is recommended for all upstreams, and helps to safeguard against common dependency confusion attack vectors. */
		trust_level?: 'Trusted' | 'Untrusted';
		/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
		upstream_url: string;
		/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
		verify_ssl?: boolean;
	};
	'upstreams.npm.update': {
		owner: string;
		identifier: string;
		slug_perm: string;
		/** The authentication mode to use when accessing this upstream. */
		auth_mode?: 'None' | 'Username and Password' | 'Token';
		/** Secret to provide with requests to upstream. */
		auth_secret?: string | null;
		/** Username to provide with requests to upstream. */
		auth_username?: string | null;
		/** The key for extra header #1 to send to upstream. */
		extra_header_1?: string | null;
		/** The key for extra header #2 to send to upstream. */
		extra_header_2?: string | null;
		/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_1?: string | null;
		/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_2?: string | null;
		/** Whether or not this upstream is active and ready for requests. */
		is_active?: boolean;
		/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
		mode?: 'Proxy Only' | 'Cache and Proxy' | 'Cache Only';
		/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
		name?: string;
		/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
		priority?: number;
		/** Trust level allows for control of the visibility of upstream artifacts to native package managers. Where supported by formats, the default level (untrusted) is recommended for all upstreams, and helps to safeguard against common dependency confusion attack vectors. */
		trust_level?: 'Trusted' | 'Untrusted';
		/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
		upstream_url?: string;
		/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
		verify_ssl?: boolean;
	};
	'upstreams.nuget.create': {
		owner: string;
		identifier: string;
		/** The authentication mode to use when accessing this upstream. */
		auth_mode?: 'None' | 'Username and Password';
		/** Secret to provide with requests to upstream. */
		auth_secret?: string | null;
		/** Username to provide with requests to upstream. */
		auth_username?: string | null;
		/** The key for extra header #1 to send to upstream. */
		extra_header_1?: string | null;
		/** The key for extra header #2 to send to upstream. */
		extra_header_2?: string | null;
		/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_1?: string | null;
		/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_2?: string | null;
		/** Whether or not this upstream is active and ready for requests. */
		is_active?: boolean;
		/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
		mode?: 'Proxy Only' | 'Cache and Proxy' | 'Cache Only';
		/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
		name: string;
		/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
		priority?: number;
		/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
		upstream_url: string;
		/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
		verify_ssl?: boolean;
	};
	'upstreams.nuget.delete': {
		owner: string;
		identifier: string;
		slug_perm: string;
	};
	'upstreams.nuget.get': {
		owner: string;
		identifier: string;
		slug_perm: string;
	};
	'upstreams.nuget.list': {
		owner: string;
		identifier: string;
		/** A page number within the paginated result set. */
		page?: number;
		/** Number of results to return per page. */
		page_size?: number;
	};
	'upstreams.nuget.replace': {
		owner: string;
		identifier: string;
		slug_perm: string;
		/** The authentication mode to use when accessing this upstream. */
		auth_mode?: 'None' | 'Username and Password';
		/** Secret to provide with requests to upstream. */
		auth_secret?: string | null;
		/** Username to provide with requests to upstream. */
		auth_username?: string | null;
		/** The key for extra header #1 to send to upstream. */
		extra_header_1?: string | null;
		/** The key for extra header #2 to send to upstream. */
		extra_header_2?: string | null;
		/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_1?: string | null;
		/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_2?: string | null;
		/** Whether or not this upstream is active and ready for requests. */
		is_active?: boolean;
		/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
		mode?: 'Proxy Only' | 'Cache and Proxy' | 'Cache Only';
		/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
		name: string;
		/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
		priority?: number;
		/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
		upstream_url: string;
		/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
		verify_ssl?: boolean;
	};
	'upstreams.nuget.update': {
		owner: string;
		identifier: string;
		slug_perm: string;
		/** The authentication mode to use when accessing this upstream. */
		auth_mode?: 'None' | 'Username and Password';
		/** Secret to provide with requests to upstream. */
		auth_secret?: string | null;
		/** Username to provide with requests to upstream. */
		auth_username?: string | null;
		/** The key for extra header #1 to send to upstream. */
		extra_header_1?: string | null;
		/** The key for extra header #2 to send to upstream. */
		extra_header_2?: string | null;
		/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_1?: string | null;
		/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_2?: string | null;
		/** Whether or not this upstream is active and ready for requests. */
		is_active?: boolean;
		/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
		mode?: 'Proxy Only' | 'Cache and Proxy' | 'Cache Only';
		/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
		name?: string;
		/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
		priority?: number;
		/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
		upstream_url?: string;
		/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
		verify_ssl?: boolean;
	};
	'upstreams.python.create': {
		owner: string;
		identifier: string;
		/** The authentication mode to use when accessing this upstream. */
		auth_mode?: 'None' | 'Username and Password';
		/** Secret to provide with requests to upstream. */
		auth_secret?: string | null;
		/** Username to provide with requests to upstream. */
		auth_username?: string | null;
		/** The key for extra header #1 to send to upstream. */
		extra_header_1?: string | null;
		/** The key for extra header #2 to send to upstream. */
		extra_header_2?: string | null;
		/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_1?: string | null;
		/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_2?: string | null;
		/** Whether or not this upstream is active and ready for requests. */
		is_active?: boolean;
		/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
		mode?: 'Proxy Only' | 'Cache and Proxy' | 'Cache Only';
		/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
		name: string;
		/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
		priority?: number;
		/** Trust level allows for control of the visibility of upstream artifacts to native package managers. Where supported by formats, the default level (untrusted) is recommended for all upstreams, and helps to safeguard against common dependency confusion attack vectors. */
		trust_level?: 'Trusted' | 'Untrusted';
		/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
		upstream_url: string;
		/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
		verify_ssl?: boolean;
	};
	'upstreams.python.delete': {
		owner: string;
		identifier: string;
		slug_perm: string;
	};
	'upstreams.python.get': {
		owner: string;
		identifier: string;
		slug_perm: string;
	};
	'upstreams.python.list': {
		owner: string;
		identifier: string;
		/** A page number within the paginated result set. */
		page?: number;
		/** Number of results to return per page. */
		page_size?: number;
	};
	'upstreams.python.replace': {
		owner: string;
		identifier: string;
		slug_perm: string;
		/** The authentication mode to use when accessing this upstream. */
		auth_mode?: 'None' | 'Username and Password';
		/** Secret to provide with requests to upstream. */
		auth_secret?: string | null;
		/** Username to provide with requests to upstream. */
		auth_username?: string | null;
		/** The key for extra header #1 to send to upstream. */
		extra_header_1?: string | null;
		/** The key for extra header #2 to send to upstream. */
		extra_header_2?: string | null;
		/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_1?: string | null;
		/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_2?: string | null;
		/** Whether or not this upstream is active and ready for requests. */
		is_active?: boolean;
		/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
		mode?: 'Proxy Only' | 'Cache and Proxy' | 'Cache Only';
		/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
		name: string;
		/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
		priority?: number;
		/** Trust level allows for control of the visibility of upstream artifacts to native package managers. Where supported by formats, the default level (untrusted) is recommended for all upstreams, and helps to safeguard against common dependency confusion attack vectors. */
		trust_level?: 'Trusted' | 'Untrusted';
		/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
		upstream_url: string;
		/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
		verify_ssl?: boolean;
	};
	'upstreams.python.update': {
		owner: string;
		identifier: string;
		slug_perm: string;
		/** The authentication mode to use when accessing this upstream. */
		auth_mode?: 'None' | 'Username and Password';
		/** Secret to provide with requests to upstream. */
		auth_secret?: string | null;
		/** Username to provide with requests to upstream. */
		auth_username?: string | null;
		/** The key for extra header #1 to send to upstream. */
		extra_header_1?: string | null;
		/** The key for extra header #2 to send to upstream. */
		extra_header_2?: string | null;
		/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_1?: string | null;
		/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_2?: string | null;
		/** Whether or not this upstream is active and ready for requests. */
		is_active?: boolean;
		/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
		mode?: 'Proxy Only' | 'Cache and Proxy' | 'Cache Only';
		/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
		name?: string;
		/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
		priority?: number;
		/** Trust level allows for control of the visibility of upstream artifacts to native package managers. Where supported by formats, the default level (untrusted) is recommended for all upstreams, and helps to safeguard against common dependency confusion attack vectors. */
		trust_level?: 'Trusted' | 'Untrusted';
		/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
		upstream_url?: string;
		/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
		verify_ssl?: boolean;
	};
	'upstreams.rpm.create': {
		owner: string;
		identifier: string;
		/** The authentication mode to use when accessing this upstream. */
		auth_mode?: 'None' | 'Username and Password';
		/** Secret to provide with requests to upstream. */
		auth_secret?: string | null;
		/** Username to provide with requests to upstream. */
		auth_username?: string | null;
		/** The distribution version that packages found on this upstream will be associated with. */
		distro_version: string;
		/** The key for extra header #1 to send to upstream. */
		extra_header_1?: string | null;
		/** The key for extra header #2 to send to upstream. */
		extra_header_2?: string | null;
		/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_1?: string | null;
		/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_2?: string | null;
		/** A public GPG key to associate with packages found on this upstream. When using the Cloudsmith setup script, this GPG key will be automatically imported on your deployment machines to allow upstream packages to validate and install. */
		gpg_key_inline?: string | null;
		/** When provided, Cloudsmith will fetch, validate, and associate a public GPG key found at the provided URL. When using the Cloudsmith setup script, this GPG key will be automatically imported on your deployment machines to allow upstream packages to validate and install. */
		gpg_key_url?: string | null;
		/** The GPG signature verification mode for this upstream. */
		gpg_verification?: 'Allow All' | 'Warn on Invalid' | 'Reject Invalid';
		/** When checked, source packages will be available from this upstream. */
		include_sources?: boolean;
		/** Whether or not this upstream is active and ready for requests. */
		is_active?: boolean;
		/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
		mode?: 'Proxy Only' | 'Cache and Proxy' | 'Cache Only';
		/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
		name: string;
		/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
		priority?: number;
		/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
		upstream_url: string;
		/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
		verify_ssl?: boolean;
	};
	'upstreams.rpm.delete': {
		owner: string;
		identifier: string;
		slug_perm: string;
	};
	'upstreams.rpm.get': {
		owner: string;
		identifier: string;
		slug_perm: string;
	};
	'upstreams.rpm.list': {
		owner: string;
		identifier: string;
		/** A page number within the paginated result set. */
		page?: number;
		/** Number of results to return per page. */
		page_size?: number;
	};
	'upstreams.rpm.replace': {
		owner: string;
		identifier: string;
		slug_perm: string;
		/** The authentication mode to use when accessing this upstream. */
		auth_mode?: 'None' | 'Username and Password';
		/** Secret to provide with requests to upstream. */
		auth_secret?: string | null;
		/** Username to provide with requests to upstream. */
		auth_username?: string | null;
		/** The distribution version that packages found on this upstream will be associated with. */
		distro_version: string;
		/** The key for extra header #1 to send to upstream. */
		extra_header_1?: string | null;
		/** The key for extra header #2 to send to upstream. */
		extra_header_2?: string | null;
		/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_1?: string | null;
		/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_2?: string | null;
		/** A public GPG key to associate with packages found on this upstream. When using the Cloudsmith setup script, this GPG key will be automatically imported on your deployment machines to allow upstream packages to validate and install. */
		gpg_key_inline?: string | null;
		/** When provided, Cloudsmith will fetch, validate, and associate a public GPG key found at the provided URL. When using the Cloudsmith setup script, this GPG key will be automatically imported on your deployment machines to allow upstream packages to validate and install. */
		gpg_key_url?: string | null;
		/** The GPG signature verification mode for this upstream. */
		gpg_verification?: 'Allow All' | 'Warn on Invalid' | 'Reject Invalid';
		/** When checked, source packages will be available from this upstream. */
		include_sources?: boolean;
		/** Whether or not this upstream is active and ready for requests. */
		is_active?: boolean;
		/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
		mode?: 'Proxy Only' | 'Cache and Proxy' | 'Cache Only';
		/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
		name: string;
		/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
		priority?: number;
		/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
		upstream_url: string;
		/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
		verify_ssl?: boolean;
	};
	'upstreams.rpm.update': {
		owner: string;
		identifier: string;
		slug_perm: string;
		/** The authentication mode to use when accessing this upstream. */
		auth_mode?: 'None' | 'Username and Password';
		/** Secret to provide with requests to upstream. */
		auth_secret?: string | null;
		/** Username to provide with requests to upstream. */
		auth_username?: string | null;
		/** The distribution version that packages found on this upstream will be associated with. */
		distro_version?: string;
		/** The key for extra header #1 to send to upstream. */
		extra_header_1?: string | null;
		/** The key for extra header #2 to send to upstream. */
		extra_header_2?: string | null;
		/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_1?: string | null;
		/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_2?: string | null;
		/** A public GPG key to associate with packages found on this upstream. When using the Cloudsmith setup script, this GPG key will be automatically imported on your deployment machines to allow upstream packages to validate and install. */
		gpg_key_inline?: string | null;
		/** When provided, Cloudsmith will fetch, validate, and associate a public GPG key found at the provided URL. When using the Cloudsmith setup script, this GPG key will be automatically imported on your deployment machines to allow upstream packages to validate and install. */
		gpg_key_url?: string | null;
		/** The GPG signature verification mode for this upstream. */
		gpg_verification?: 'Allow All' | 'Warn on Invalid' | 'Reject Invalid';
		/** When checked, source packages will be available from this upstream. */
		include_sources?: boolean;
		/** Whether or not this upstream is active and ready for requests. */
		is_active?: boolean;
		/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
		mode?: 'Proxy Only' | 'Cache and Proxy' | 'Cache Only';
		/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
		name?: string;
		/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
		priority?: number;
		/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
		upstream_url?: string;
		/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
		verify_ssl?: boolean;
	};
	'upstreams.ruby.create': {
		owner: string;
		identifier: string;
		/** The authentication mode to use when accessing this upstream. */
		auth_mode?: 'None' | 'Username and Password';
		/** Secret to provide with requests to upstream. */
		auth_secret?: string | null;
		/** Username to provide with requests to upstream. */
		auth_username?: string | null;
		/** The key for extra header #1 to send to upstream. */
		extra_header_1?: string | null;
		/** The key for extra header #2 to send to upstream. */
		extra_header_2?: string | null;
		/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_1?: string | null;
		/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_2?: string | null;
		/** Whether or not this upstream is active and ready for requests. */
		is_active?: boolean;
		/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
		mode?: 'Proxy Only' | 'Cache and Proxy' | 'Cache Only';
		/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
		name: string;
		/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
		priority?: number;
		/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
		upstream_url: string;
		/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
		verify_ssl?: boolean;
	};
	'upstreams.ruby.delete': {
		owner: string;
		identifier: string;
		slug_perm: string;
	};
	'upstreams.ruby.get': {
		owner: string;
		identifier: string;
		slug_perm: string;
	};
	'upstreams.ruby.list': {
		owner: string;
		identifier: string;
		/** A page number within the paginated result set. */
		page?: number;
		/** Number of results to return per page. */
		page_size?: number;
	};
	'upstreams.ruby.replace': {
		owner: string;
		identifier: string;
		slug_perm: string;
		/** The authentication mode to use when accessing this upstream. */
		auth_mode?: 'None' | 'Username and Password';
		/** Secret to provide with requests to upstream. */
		auth_secret?: string | null;
		/** Username to provide with requests to upstream. */
		auth_username?: string | null;
		/** The key for extra header #1 to send to upstream. */
		extra_header_1?: string | null;
		/** The key for extra header #2 to send to upstream. */
		extra_header_2?: string | null;
		/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_1?: string | null;
		/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_2?: string | null;
		/** Whether or not this upstream is active and ready for requests. */
		is_active?: boolean;
		/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
		mode?: 'Proxy Only' | 'Cache and Proxy' | 'Cache Only';
		/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
		name: string;
		/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
		priority?: number;
		/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
		upstream_url: string;
		/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
		verify_ssl?: boolean;
	};
	'upstreams.ruby.update': {
		owner: string;
		identifier: string;
		slug_perm: string;
		/** The authentication mode to use when accessing this upstream. */
		auth_mode?: 'None' | 'Username and Password';
		/** Secret to provide with requests to upstream. */
		auth_secret?: string | null;
		/** Username to provide with requests to upstream. */
		auth_username?: string | null;
		/** The key for extra header #1 to send to upstream. */
		extra_header_1?: string | null;
		/** The key for extra header #2 to send to upstream. */
		extra_header_2?: string | null;
		/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_1?: string | null;
		/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_2?: string | null;
		/** Whether or not this upstream is active and ready for requests. */
		is_active?: boolean;
		/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
		mode?: 'Proxy Only' | 'Cache and Proxy' | 'Cache Only';
		/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
		name?: string;
		/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
		priority?: number;
		/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
		upstream_url?: string;
		/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
		verify_ssl?: boolean;
	};
	'upstreams.skills.create': {
		owner: string;
		identifier: string;
		/** The authentication mode to use when accessing this upstream. */
		auth_mode?: 'None' | 'Token';
		/** Secret to provide with requests to upstream. */
		auth_secret?: string | null;
		/** Username to provide with requests to upstream. */
		auth_username?: string | null;
		/** The package types to serve from the upstream: skills, plugins, or both. */
		contents?: 'Skills' | 'Plugins' | 'Skills and plugins';
		/** The key for extra header #1 to send to upstream. */
		extra_header_1?: string | null;
		/** The key for extra header #2 to send to upstream. */
		extra_header_2?: string | null;
		/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_1?: string | null;
		/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_2?: string | null;
		/** Whether or not this upstream is active and ready for requests. */
		is_active?: boolean;
		/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
		mode?: 'Proxy Only' | 'Cache and Proxy' | 'Cache Only';
		/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
		name: string;
		/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
		priority?: number;
		/** Exact ClawHub releases to cache. */
		selections?: Array<CloudsmithSkillsUpstreamSelectionInput>;
		/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
		upstream_url: string;
		/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
		verify_ssl?: boolean;
	};
	'upstreams.skills.delete': {
		owner: string;
		identifier: string;
		slug_perm: string;
	};
	'upstreams.skills.get': {
		owner: string;
		identifier: string;
		slug_perm: string;
	};
	'upstreams.skills.list': {
		owner: string;
		identifier: string;
		/** A page number within the paginated result set. */
		page?: number;
		/** Number of results to return per page. */
		page_size?: number;
	};
	'upstreams.skills.replace': {
		owner: string;
		identifier: string;
		slug_perm: string;
		/** The authentication mode to use when accessing this upstream. */
		auth_mode?: 'None' | 'Token';
		/** Secret to provide with requests to upstream. */
		auth_secret?: string | null;
		/** Username to provide with requests to upstream. */
		auth_username?: string | null;
		/** The package types to serve from the upstream: skills, plugins, or both. */
		contents?: 'Skills' | 'Plugins' | 'Skills and plugins';
		/** The key for extra header #1 to send to upstream. */
		extra_header_1?: string | null;
		/** The key for extra header #2 to send to upstream. */
		extra_header_2?: string | null;
		/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_1?: string | null;
		/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_2?: string | null;
		/** Whether or not this upstream is active and ready for requests. */
		is_active?: boolean;
		/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
		mode?: 'Proxy Only' | 'Cache and Proxy' | 'Cache Only';
		/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
		name: string;
		/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
		priority?: number;
		/** Exact ClawHub releases to cache. */
		selections?: Array<CloudsmithSkillsUpstreamSelectionInput>;
		/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
		upstream_url: string;
		/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
		verify_ssl?: boolean;
	};
	'upstreams.skills.update': {
		owner: string;
		identifier: string;
		slug_perm: string;
		/** The authentication mode to use when accessing this upstream. */
		auth_mode?: 'None' | 'Token';
		/** Secret to provide with requests to upstream. */
		auth_secret?: string | null;
		/** Username to provide with requests to upstream. */
		auth_username?: string | null;
		/** The package types to serve from the upstream: skills, plugins, or both. */
		contents?: 'Skills' | 'Plugins' | 'Skills and plugins';
		/** The key for extra header #1 to send to upstream. */
		extra_header_1?: string | null;
		/** The key for extra header #2 to send to upstream. */
		extra_header_2?: string | null;
		/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_1?: string | null;
		/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_2?: string | null;
		/** Whether or not this upstream is active and ready for requests. */
		is_active?: boolean;
		/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
		mode?: 'Proxy Only' | 'Cache and Proxy' | 'Cache Only';
		/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
		name?: string;
		/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
		priority?: number;
		/** Exact ClawHub releases to cache. */
		selections?: Array<CloudsmithSkillsUpstreamSelectionInput>;
		/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
		upstream_url?: string;
		/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
		verify_ssl?: boolean;
	};
	'upstreams.swift.create': {
		owner: string;
		identifier: string;
		/** The authentication mode to use when accessing this upstream. */
		auth_mode?: 'None' | 'Username and Password';
		/** Secret to provide with requests to upstream. */
		auth_secret?: string | null;
		/** Username to provide with requests to upstream. */
		auth_username?: string | null;
		/** The key for extra header #1 to send to upstream. */
		extra_header_1?: string | null;
		/** The key for extra header #2 to send to upstream. */
		extra_header_2?: string | null;
		/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_1?: string | null;
		/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_2?: string | null;
		/** Whether or not this upstream is active and ready for requests. */
		is_active?: boolean;
		/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
		mode?: 'Proxy Only' | 'Cache and Proxy';
		/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
		name: string;
		/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
		priority?: number;
		/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
		upstream_url: string;
		/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
		verify_ssl?: boolean;
	};
	'upstreams.swift.delete': {
		owner: string;
		identifier: string;
		slug_perm: string;
	};
	'upstreams.swift.get': {
		owner: string;
		identifier: string;
		slug_perm: string;
	};
	'upstreams.swift.list': {
		owner: string;
		identifier: string;
		/** A page number within the paginated result set. */
		page?: number;
		/** Number of results to return per page. */
		page_size?: number;
	};
	'upstreams.swift.replace': {
		owner: string;
		identifier: string;
		slug_perm: string;
		/** The authentication mode to use when accessing this upstream. */
		auth_mode?: 'None' | 'Username and Password';
		/** Secret to provide with requests to upstream. */
		auth_secret?: string | null;
		/** Username to provide with requests to upstream. */
		auth_username?: string | null;
		/** The key for extra header #1 to send to upstream. */
		extra_header_1?: string | null;
		/** The key for extra header #2 to send to upstream. */
		extra_header_2?: string | null;
		/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_1?: string | null;
		/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_2?: string | null;
		/** Whether or not this upstream is active and ready for requests. */
		is_active?: boolean;
		/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
		mode?: 'Proxy Only' | 'Cache and Proxy';
		/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
		name: string;
		/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
		priority?: number;
		/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
		upstream_url: string;
		/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
		verify_ssl?: boolean;
	};
	'upstreams.swift.update': {
		owner: string;
		identifier: string;
		slug_perm: string;
		/** The authentication mode to use when accessing this upstream. */
		auth_mode?: 'None' | 'Username and Password';
		/** Secret to provide with requests to upstream. */
		auth_secret?: string | null;
		/** Username to provide with requests to upstream. */
		auth_username?: string | null;
		/** The key for extra header #1 to send to upstream. */
		extra_header_1?: string | null;
		/** The key for extra header #2 to send to upstream. */
		extra_header_2?: string | null;
		/** The value for extra header #1 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_1?: string | null;
		/** The value for extra header #2 to send to upstream. This is stored as plaintext, and is NOT encrypted. */
		extra_value_2?: string | null;
		/** Whether or not this upstream is active and ready for requests. */
		is_active?: boolean;
		/** The mode that this upstream should operate in. Upstream sources can be used to proxy resolved packages, as well as operate in a proxy/cache or cache only mode. */
		mode?: 'Proxy Only' | 'Cache and Proxy';
		/** A descriptive name for this upstream source. A shortened version of this name will be used for tagging cached packages retrieved from this upstream. */
		name?: string;
		/** Upstream sources are selected for resolving requests by sequential order (1..n), followed by creation date. */
		priority?: number;
		/** The URL for this upstream source. This must be a fully qualified URL including any path elements required to reach the root of the repository. */
		upstream_url?: string;
		/** If enabled, SSL certificates are verified when requests are made to this upstream. It's recommended to leave this enabled for all public sources to help mitigate Man-In-The-Middle (MITM) attacks. Please note this only applies to HTTPS upstreams. */
		verify_ssl?: boolean;
	};
	'user.apiKeys.create': Record<string, never>;
	'user.apiKeys.list': {
		/** A page number within the paginated result set. */
		page?: number;
		/** Number of results to return per page. */
		page_size?: number;
	};
	'user.apiKeys.refresh': {
		slug_perm: string;
	};
	'user.get': Record<string, never>;
	'users.getProfile': {
		slug: string;
	};
	'vulnerablePackages.listForRepo': {
		/** Filter by malware classification (MAL- prefix or CWE-506). When true, only malware entries are returned; when false, malware entries are excluded. */
		is_malware?: boolean | null;
		/** A page number within the paginated result set. */
		page?: number;
		/** Number of results to return per page. */
		page_size?: number;
		repo: string;
		/** Filter by the severity bucket. Accepted values: critical, high, medium, low, unknown, malware. * `critical` - critical * `high` - high * `low` - low * `malware` - malware * `medium` - medium * `unknown` - unknown */
		threat_level?:
			| 'critical'
			| 'high'
			| 'low'
			| 'malware'
			| 'medium'
			| 'unknown';
		/** Filter by OSV vulnerability identifier (e.g., CVE-2024-1234 or GHSA-xxxx). Matching is exact and case-sensitive, and also checks the aliases and upstream identifiers of each advisory. */
		vulnerability_id?: string;
		workspace: string;
	};
	'vulnerablePackages.listForWorkspace': {
		/** Filter by malware classification (MAL- prefix or CWE-506). When true, only malware entries are returned; when false, malware entries are excluded. */
		is_malware?: boolean | null;
		/** A page number within the paginated result set. */
		page?: number;
		/** Number of results to return per page. */
		page_size?: number;
		/** Filter by the severity bucket. Accepted values: critical, high, medium, low, unknown, malware. * `critical` - critical * `high` - high * `low` - low * `malware` - malware * `medium` - medium * `unknown` - unknown */
		threat_level?:
			| 'critical'
			| 'high'
			| 'low'
			| 'malware'
			| 'medium'
			| 'unknown';
		/** Filter by OSV vulnerability identifier (e.g., CVE-2024-1234 or GHSA-xxxx). Matching is exact and case-sensitive, and also checks the aliases and upstream identifiers of each advisory. */
		vulnerability_id?: string;
		workspace: string;
	};
	'webhooks.create': {
		owner: string;
		repo: string;
		events: Array<
			| '*'
			| 'package.created'
			| 'package.deleted'
			| 'package.downloaded'
			| 'package.failed'
			| 'package.quarantined'
			| 'package.released'
			| 'package.restored'
			| 'package.security_scanned'
			| 'package.synced'
			| 'package.syncing'
			| 'package.tags_updated'
		> | null;
		/** If enabled, the webhook will trigger on subscribed events and send payloads to the configured target URL. */
		is_active?: boolean;
		/** The package-based search query for webhooks to fire. This uses the same syntax as the standard search used for repositories, and also supports boolean logic operators such as OR/AND/NOT and parentheses for grouping. If a package does not match, the webhook will not fire. */
		package_query?: string | null;
		/** The format of the payloads for webhook requests. Valid options are: (0) JSON, (1) JSON array, (2) form encoded JSON and (3) Handlebars template. */
		request_body_format?: 0 | 1 | 2 | 3;
		/** The format of the payloads for webhook requests. Valid options are: (0) Generic/user defined, (1) JSON and (2) XML. */
		request_body_template_format?: 0 | 1 | 2;
		/** The value that will be sent for the 'Content Type' header. */
		request_content_type?: string | null;
		/** The header to send the predefined secret in. This must be unique from existing headers or it won't be sent. You can use this as a form of authentication on the endpoint side. */
		secret_header?: string | null;
		/** The value for the predefined secret (note: this is treated as a passphrase and is encrypted when we store it). You can use this as a form of authentication on the endpoint side. */
		secret_value?: string | null;
		/** The value for the signature key - This is used to generate an HMAC-based hex digest of the request body, which we send as the X-Cloudsmith-Signature header so that you can ensure that the request wasn't modified by a malicious party (note: this is treated as a passphrase and is encrypted when we… */
		signature_key?: string;
		/** The destination URL that webhook payloads will be POST'ed to. */
		target_url: string;
		templates: Array<CloudsmithWebhookTemplateInput> | null;
		/** If enabled, SSL certificates is verified when webhooks are sent. It's recommended to leave this enabled as not verifying the integrity of SSL certificates leaves you susceptible to Man-in-the-Middle (MITM) attacks. */
		verify_ssl?: boolean;
	};
	'webhooks.delete': {
		owner: string;
		repo: string;
		identifier: string;
	};
	'webhooks.get': {
		owner: string;
		repo: string;
		identifier: string;
	};
	'webhooks.list': {
		owner: string;
		repo: string;
		/** A page number within the paginated result set. */
		page?: number;
		/** Number of results to return per page. */
		page_size?: number;
	};
	'webhooks.update': {
		owner: string;
		repo: string;
		identifier: string;
		events?: Array<
			| '*'
			| 'package.created'
			| 'package.deleted'
			| 'package.downloaded'
			| 'package.failed'
			| 'package.quarantined'
			| 'package.released'
			| 'package.restored'
			| 'package.security_scanned'
			| 'package.synced'
			| 'package.syncing'
			| 'package.tags_updated'
		> | null;
		/** If enabled, the webhook will trigger on subscribed events and send payloads to the configured target URL. */
		is_active?: boolean;
		/** The package-based search query for webhooks to fire. This uses the same syntax as the standard search used for repositories, and also supports boolean logic operators such as OR/AND/NOT and parentheses for grouping. If a package does not match, the webhook will not fire. */
		package_query?: string | null;
		/** The format of the payloads for webhook requests. Valid options are: (0) JSON, (1) JSON array, (2) form encoded JSON and (3) Handlebars template. */
		request_body_format?: 0 | 1 | 2 | 3;
		/** The format of the payloads for webhook requests. Valid options are: (0) Generic/user defined, (1) JSON and (2) XML. */
		request_body_template_format?: 0 | 1 | 2;
		/** The value that will be sent for the 'Content Type' header. */
		request_content_type?: string | null;
		/** The header to send the predefined secret in. This must be unique from existing headers or it won't be sent. You can use this as a form of authentication on the endpoint side. */
		secret_header?: string | null;
		/** The value for the predefined secret (note: this is treated as a passphrase and is encrypted when we store it). You can use this as a form of authentication on the endpoint side. */
		secret_value?: string | null;
		/** The value for the signature key - This is used to generate an HMAC-based hex digest of the request body, which we send as the X-Cloudsmith-Signature header so that you can ensure that the request wasn't modified by a malicious party (note: this is treated as a passphrase and is encrypted when we… */
		signature_key?: string;
		/** The destination URL that webhook payloads will be POST'ed to. */
		target_url?: string;
		templates?: Array<CloudsmithWebhookTemplateInput> | null;
		/** If enabled, SSL certificates is verified when webhooks are sent. It's recommended to leave this enabled as not verifying the integrity of SSL certificates leaves you susceptible to Man-in-the-Middle (MITM) attacks. */
		verify_ssl?: boolean;
	};
	'workspaces.listDomains': {
		/** Filter to the domain with this name. The match ignores case. */
		domain_name?: string;
		/** Filter by the scope of the domain. * `GLOBAL` - Global * `WORKSPACE` - Workspace * `REPOSITORY` - Repository */
		domain_scope?: 'GLOBAL' | 'WORKSPACE' | 'REPOSITORY';
		/** Filter by the purpose the domain serves. * `DOWNLOAD` - Downloads * `UPLOAD` - Uploads * `CLOUDSMITH_API` - Cloudsmith API * `NATIVE_SKILLS` - Native API: AI skills * `NATIVE_CARGO` - Native API: Cargo * `NATIVE_COMPOSER` - Native API: Composer * `NATIVE_CONAN` - Native API: Conan *… */
		domain_type?:
			| 'DOWNLOAD'
			| 'UPLOAD'
			| 'CLOUDSMITH_API'
			| 'NATIVE_SKILLS'
			| 'NATIVE_CARGO'
			| 'NATIVE_COMPOSER'
			| 'NATIVE_CONAN'
			| 'NATIVE_CONDA'
			| 'NATIVE_DART'
			| 'NATIVE_DOCKER'
			| 'NATIVE_GENERIC'
			| 'NATIVE_GO'
			| 'NATIVE_HELM_OCI'
			| 'NATIVE_HEX'
			| 'NATIVE_HUGGINGFACE'
			| 'NATIVE_MAVEN'
			| 'NATIVE_NIX'
			| 'NATIVE_NPM'
			| 'NATIVE_NUGET'
			| 'NATIVE_PYTHON'
			| 'NATIVE_RUBY'
			| 'NATIVE_SWIFT'
			| 'NATIVE_TERRAFORM'
			| 'NATIVE_VSX';
		/** Comma-separated fields to include in the response (e.g. `domain_name,domain_type`). */
		fields?: string;
		/** A page number within the paginated result set. */
		page?: number;
		/** Number of results to return per page. */
		page_size?: number;
		/** Filter to domains that serve this repository, plus the domains that serve the whole workspace. Omit to list domains for all repositories. */
		repository?: string;
		/** The `name` of the Workspace. */
		workspace: string;
	};
};

export type CloudsmithOperationOutputs = {
	'analytics.listPackageLogs': CloudsmithPaginatedPackageLogsResponseList;
	'auditLog.listForRepo': Array<CloudsmithRepositoryAuditLog>;
	'auditLog.listForWorkspace': Array<CloudsmithNamespaceAuditLog>;
	'badges.getVersion': CloudsmithPackageVersionBadge;
	'broadcasts.createToken': CloudsmithBroadcastToken;
	'distros.get': CloudsmithDistributionFull;
	'distros.list': Array<CloudsmithDistributionFull>;
	'entitlements.create': CloudsmithRepositoryToken;
	'entitlements.delete': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'entitlements.disable': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'entitlements.enable': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'entitlements.get': CloudsmithRepositoryToken;
	'entitlements.list': Array<CloudsmithRepositoryToken>;
	'entitlements.refresh': CloudsmithRepositoryTokenRefresh;
	'entitlements.reset': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'entitlements.sync': CloudsmithRepositoryTokenSync;
	'entitlements.togglePrivateBroadcasts': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'entitlements.update': CloudsmithRepositoryToken;
	'files.abort': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'files.complete': CloudsmithPackageFileUpload;
	'files.create': CloudsmithPackageFileUpload;
	'files.getInfo': CloudsmithPackageFilePartsUpload;
	'files.validate': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'formats.get': CloudsmithFormat;
	'formats.list': Array<CloudsmithFormat>;
	'metrics.entitlements.listForRepo': CloudsmithEntitlementUsageMetrics;
	'metrics.entitlements.listForWorkspace': CloudsmithEntitlementUsageMetrics;
	'metrics.packages.list': CloudsmithPackageUsageMetrics;
	'namespaces.get': CloudsmithNamespace;
	'namespaces.list': Array<CloudsmithNamespace>;
	'oidc.exchangeToken': {
		/** Serialized JWT to be used for authentication. */
		token?: string | null;
	};
	'orgs.apiKeyRules.create': CloudsmithOrganizationApiKeyRule;
	'orgs.apiKeyRules.delete': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'orgs.apiKeyRules.get': CloudsmithOrganizationApiKeyRule;
	'orgs.apiKeyRules.list': Array<CloudsmithOrganizationApiKeyRule>;
	'orgs.apiKeyRules.replace': CloudsmithOrganizationApiKeyRule;
	'orgs.apiKeyRules.update': CloudsmithOrganizationApiKeyRule;
	'orgs.customDomains.list': Array<CloudsmithOrganizationCustomDomains>;
	'orgs.delete': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'orgs.denyPolicies.create': CloudsmithPackageDenyPolicy;
	'orgs.denyPolicies.delete': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'orgs.denyPolicies.get': CloudsmithPackageDenyPolicy;
	'orgs.denyPolicies.list': Array<CloudsmithPackageDenyPolicy>;
	'orgs.denyPolicies.replace': CloudsmithPackageDenyPolicy;
	'orgs.denyPolicies.update': CloudsmithPackageDenyPolicy;
	'orgs.get': CloudsmithOrganization;
	'orgs.invites.create': CloudsmithOrganizationInvite;
	'orgs.invites.delete': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'orgs.invites.extend': CloudsmithOrganizationInviteExtend;
	'orgs.invites.list': Array<CloudsmithOrganizationInvite>;
	'orgs.invites.resend': CloudsmithOrganizationInviteExtend;
	'orgs.invites.update': CloudsmithOrganizationInvite;
	'orgs.licensePolicies.create': CloudsmithOrganizationPackageLicensePolicy;
	'orgs.licensePolicies.delete': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'orgs.licensePolicies.get': CloudsmithOrganizationPackageLicensePolicy;
	'orgs.licensePolicies.list': Array<CloudsmithOrganizationPackageLicensePolicy>;
	'orgs.licensePolicies.replace': CloudsmithOrganizationPackageLicensePolicy;
	'orgs.licensePolicies.update': CloudsmithOrganizationPackageLicensePolicy;
	'orgs.licensePolicyEvaluations.create': CloudsmithPackageLicensePolicyEvaluationRequest;
	'orgs.licensePolicyEvaluations.get': CloudsmithPackageLicensePolicyEvaluationRequest;
	'orgs.licensePolicyEvaluations.list': Array<CloudsmithPackageLicensePolicyEvaluationRequest>;
	'orgs.licensePolicyViolations.list': {
		next?: string | null;
		previous?: string | null;
		results?: Array<CloudsmithPackageLicensePolicyViolationLog> | null;
	};
	'orgs.list': Array<CloudsmithOrganization>;
	'orgs.members.delete': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'orgs.members.get': CloudsmithOrganizationMembership;
	'orgs.members.list': Array<CloudsmithOrganizationMembership>;
	'orgs.members.refresh': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'orgs.members.remove': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'orgs.members.update': CloudsmithOrganizationMembership;
	'orgs.members.updateRole': CloudsmithOrganizationMembershipRoleUpdate;
	'orgs.members.updateVisibility': CloudsmithOrganizationMembershipVisibilityUpdate;
	'orgs.oidcDynamicMappings.get': CloudsmithDynamicMapping;
	'orgs.oidcDynamicMappings.list': Array<CloudsmithDynamicMapping>;
	'orgs.oidcProviders.create': CloudsmithProviderSettingsWrite;
	'orgs.oidcProviders.delete': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'orgs.oidcProviders.get': CloudsmithProviderSettings;
	'orgs.oidcProviders.list': Array<CloudsmithProviderSettings>;
	'orgs.oidcProviders.replace': CloudsmithProviderSettingsWrite;
	'orgs.oidcProviders.update': CloudsmithProviderSettingsWrite;
	'orgs.samlAuthentication.get': CloudsmithOrganizationSAMLAuth;
	'orgs.samlAuthentication.update': CloudsmithOrganizationSAMLAuth;
	'orgs.samlGroupSync.create': CloudsmithOrganizationGroupSync;
	'orgs.samlGroupSync.delete': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'orgs.samlGroupSync.disable': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'orgs.samlGroupSync.enable': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'orgs.samlGroupSync.getStatus': CloudsmithOrganizationGroupSyncStatus;
	'orgs.samlGroupSync.list': Array<CloudsmithOrganizationGroupSync>;
	'orgs.services.create': CloudsmithService;
	'orgs.services.delete': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'orgs.services.get': CloudsmithService;
	'orgs.services.list': Array<CloudsmithService>;
	'orgs.services.refresh': CloudsmithService;
	'orgs.services.update': CloudsmithService;
	'orgs.teamMembers.add': CloudsmithOrganizationTeamMembers;
	'orgs.teamMembers.list': CloudsmithOrganizationTeamMembers;
	'orgs.teamMembers.replace':
		| CloudsmithOrganizationTeamMembers
		| {
				/** Cloudsmith accepted the call; it answered with no body. */ success: true;
		  };
	'orgs.teams.create': CloudsmithOrganizationTeam;
	'orgs.teams.delete': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'orgs.teams.get': CloudsmithOrganizationTeam;
	'orgs.teams.list': Array<CloudsmithOrganizationTeam>;
	'orgs.teams.update': CloudsmithOrganizationTeam;
	'orgs.usageLimits.get': {
		/** Whether on-demand open source overage is allowed. */
		allow_open_source_overage?: boolean | null;
		/** Effective bandwidth overage limit in GB. */
		bandwidth_overage_limit?: number | null;
		/** Effective storage overage limit in GB. */
		storage_overage_limit?: number | null;
		/** Maximum allowed bandwidth overage in GB. */
		bandwidth_maximum?: number | null;
		/** Maximum allowed storage overage in GB. */
		storage_maximum?: number | null;
	};
	'orgs.usageLimits.update': {
		/** Whether on-demand open source overage is allowed. */
		allow_open_source_overage?: boolean | null;
		/** Effective bandwidth overage limit in GB. */
		bandwidth_overage_limit?: number | null;
		/** Effective storage overage limit in GB. */
		storage_overage_limit?: number | null;
	};
	'orgs.vulnerabilityPolicies.create': CloudsmithOrganizationPackageVulnerabilityPolicy;
	'orgs.vulnerabilityPolicies.delete': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'orgs.vulnerabilityPolicies.get': CloudsmithOrganizationPackageVulnerabilityPolicy;
	'orgs.vulnerabilityPolicies.list': Array<CloudsmithOrganizationPackageVulnerabilityPolicy>;
	'orgs.vulnerabilityPolicies.replace': CloudsmithOrganizationPackageVulnerabilityPolicy;
	'orgs.vulnerabilityPolicies.update': CloudsmithOrganizationPackageVulnerabilityPolicy;
	'orgs.vulnerabilityPolicyEvaluations.create': CloudsmithPackageVulnerabilityPolicyEvaluationRequest;
	'orgs.vulnerabilityPolicyEvaluations.get': CloudsmithPackageVulnerabilityPolicyEvaluationRequest;
	'orgs.vulnerabilityPolicyEvaluations.list': Array<CloudsmithPackageVulnerabilityPolicyEvaluationRequest>;
	'orgs.vulnerabilityPolicyViolations.list': {
		next?: string | null;
		previous?: string | null;
		results?: Array<CloudsmithPackageVulnerabilityPolicyViolationLog> | null;
	};
	'packageMetadata.create': CloudsmithArtifactMetadataEntry;
	'packageMetadata.delete': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'packageMetadata.get': CloudsmithArtifactMetadataRead;
	'packageMetadata.list': CloudsmithPaginatedArtifactMetadataReadList;
	'packageMetadata.update': CloudsmithArtifactMetadataEntry;
	'packageMetadata.validate': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'packages.bulkAction': CloudsmithPackageBulkActionResponse;
	'packages.copy': CloudsmithPackageCopy;
	'packages.delete': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'packages.get': CloudsmithPackageDetail;
	'packages.getStatus': CloudsmithPackageStatus;
	'packages.getVulnerabilityCounts': CloudsmithWebPackageOSVSeverityCounts;
	'packages.groups.list': {
		results?: Array<CloudsmithPackageGroup> | null;
	};
	'packages.list': Array<CloudsmithPackage>;
	'packages.listDependencies': CloudsmithPackageDependencies;
	'packages.listVulnerabilities': CloudsmithPaginatedWebOSVVulnerabilityList;
	'packages.move': CloudsmithPackageMove;
	'packages.quarantine': CloudsmithPackageQuarantine;
	'packages.resync': CloudsmithPackageResync;
	'packages.tag': CloudsmithPackage;
	'packages.updateLicense': CloudsmithPackage;
	'packages.upload.alpine': CloudsmithAlpinePackageUpload;
	'packages.upload.cargo': CloudsmithCargoPackageUpload;
	'packages.upload.cocoapods': CloudsmithCocoapodsPackageUpload;
	'packages.upload.composer': CloudsmithComposerPackageUpload;
	'packages.upload.conan': CloudsmithConanPackageUpload;
	'packages.upload.conda': CloudsmithCondaPackageUpload;
	'packages.upload.cran': CloudsmithCranPackageUpload;
	'packages.upload.dart': CloudsmithDartPackageUpload;
	'packages.upload.deb': CloudsmithDebPackageUpload;
	'packages.upload.docker': CloudsmithDockerPackageUpload;
	'packages.upload.generic': CloudsmithGenericPackageUpload;
	'packages.upload.go': CloudsmithGoPackageUpload;
	'packages.upload.helm': CloudsmithHelmPackageUpload;
	'packages.upload.hex': CloudsmithHexPackageUpload;
	'packages.upload.huggingface': CloudsmithHuggingfacePackageUpload;
	'packages.upload.luarocks': CloudsmithLuarocksPackageUpload;
	'packages.upload.maven': CloudsmithMavenPackageUpload;
	'packages.upload.mcp': CloudsmithMcpPackageUpload;
	'packages.upload.nix': CloudsmithNixPackageUpload;
	'packages.upload.npm': CloudsmithNpmPackageUpload;
	'packages.upload.nuget': CloudsmithNugetPackageUpload;
	'packages.upload.p2': CloudsmithP2PackageUpload;
	'packages.upload.python': CloudsmithPythonPackageUpload;
	'packages.upload.raw': CloudsmithRawPackageUpload;
	'packages.upload.rpm': CloudsmithRpmPackageUpload;
	'packages.upload.ruby': CloudsmithRubyPackageUpload;
	'packages.upload.skills': CloudsmithSkillsPackageUpload;
	'packages.upload.swift': CloudsmithSwiftPackageUpload;
	'packages.upload.terraform': CloudsmithTerraformPackageUpload;
	'packages.upload.vagrant': CloudsmithVagrantPackageUpload;
	'packages.validateUpload.alpine': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'packages.validateUpload.cargo': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'packages.validateUpload.cocoapods': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'packages.validateUpload.composer': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'packages.validateUpload.conan': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'packages.validateUpload.conda': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'packages.validateUpload.cran': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'packages.validateUpload.dart': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'packages.validateUpload.deb': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'packages.validateUpload.docker': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'packages.validateUpload.generic': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'packages.validateUpload.go': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'packages.validateUpload.helm': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'packages.validateUpload.hex': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'packages.validateUpload.huggingface': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'packages.validateUpload.luarocks': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'packages.validateUpload.maven': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'packages.validateUpload.mcp': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'packages.validateUpload.nix': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'packages.validateUpload.npm': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'packages.validateUpload.nuget': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'packages.validateUpload.p2': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'packages.validateUpload.python': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'packages.validateUpload.raw': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'packages.validateUpload.rpm': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'packages.validateUpload.ruby': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'packages.validateUpload.skills': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'packages.validateUpload.swift': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'packages.validateUpload.terraform': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'packages.validateUpload.vagrant': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'policies.actions.create': CloudsmithPolicyAction;
	'policies.actions.delete': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'policies.actions.get': CloudsmithPolicyAction;
	'policies.actions.list': CloudsmithPaginatedPolicyActionList;
	'policies.actions.replace': CloudsmithPolicyAction;
	'policies.actions.update': CloudsmithPolicyAction;
	'policies.create': CloudsmithPolicy;
	'policies.decisionLogs.get': CloudsmithPolicyDecisionLog;
	'policies.decisionLogs.list': CloudsmithPaginatedPolicyDecisionLogV1SummaryList;
	'policies.delete': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'policies.get': CloudsmithPolicy;
	'policies.list': CloudsmithPaginatedPolicyList;
	'policies.replace': CloudsmithPolicy;
	'policies.simulate': CloudsmithPaginatedPolicyDecisionLogList;
	'policies.update': CloudsmithPolicy;
	'policies.validate': CloudsmithPolicyValidateResponse;
	'quota.get': CloudsmithQuota;
	'quota.getHistory': CloudsmithQuotaHistory;
	'quota.getOpenSource': CloudsmithQuota;
	'quota.getOpenSourceHistory': CloudsmithQuotaHistory;
	'rateLimits.get': CloudsmithResourcesRateCheck;
	'recycleBin.action': CloudsmithPackageBulkActionResponse;
	'recycleBin.list': Array<CloudsmithRecycleBinPackage>;
	'repos.connected.create': CloudsmithConnectedRepository;
	'repos.connected.delete': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'repos.connected.get': CloudsmithConnectedRepository;
	'repos.connected.list': {
		results?: Array<CloudsmithConnectedRepository> | null;
	};
	'repos.connected.replace': CloudsmithConnectedRepository;
	'repos.connected.update': CloudsmithConnectedRepository;
	'repos.create': CloudsmithRepositoryCreate;
	'repos.delete': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'repos.ecdsaKey.get': CloudsmithRepositoryEcdsaKey;
	'repos.ecdsaKey.regenerate': CloudsmithRepositoryEcdsaKey;
	'repos.ecdsaKey.set': CloudsmithRepositoryEcdsaKey;
	'repos.ed25519Key.get': CloudsmithRepositoryEd25519Key;
	'repos.ed25519Key.regenerate': CloudsmithRepositoryEd25519Key;
	'repos.ed25519Key.set': CloudsmithRepositoryEd25519Key;
	'repos.geoip.disable': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'repos.geoip.enable': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'repos.geoip.get': CloudsmithRepositoryGeoIpRules;
	'repos.geoip.getStatus': CloudsmithRepositoryGeoIpStatus;
	'repos.geoip.replace': CloudsmithRepositoryGeoIpRules;
	'repos.geoip.test': CloudsmithRepositoryGeoIpTestAddressResponse;
	'repos.geoip.update': CloudsmithRepositoryGeoIpRules;
	'repos.get': CloudsmithRepository;
	'repos.gpgKey.get': CloudsmithRepositoryGpgKey;
	'repos.gpgKey.regenerate': CloudsmithRepositoryGpgKey;
	'repos.gpgKey.set': CloudsmithRepositoryGpgKey;
	'repos.list': Array<CloudsmithRepository>;
	'repos.listForWorkspace': Array<CloudsmithRepository>;
	'repos.privileges.list': CloudsmithRepositoryPrivilegeInput;
	'repos.privileges.replace': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'repos.privileges.update': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'repos.retention.get': CloudsmithRepositoryRetentionRules;
	'repos.retention.update': CloudsmithRepositoryRetentionRules;
	'repos.rsaKey.get': CloudsmithRepositoryRsaKey;
	'repos.rsaKey.regenerate': CloudsmithRepositoryRsaKey;
	'repos.rsaKey.set': CloudsmithRepositoryRsaKey;
	'repos.transferRegion': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'repos.update': CloudsmithRepository;
	'repos.x509EcdsaCertificate.get': CloudsmithRepositoryX509EcdsaCertificate;
	'repos.x509RsaCertificate.get': CloudsmithRepositoryX509RsaCertificate;
	'status.check': CloudsmithStatusBasic;
	'storageRegions.get': CloudsmithStorageRegion;
	'storageRegions.list': Array<CloudsmithStorageRegion>;
	'upstreams.alpine.create': CloudsmithAlpineUpstream;
	'upstreams.alpine.delete': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'upstreams.alpine.get': CloudsmithAlpineUpstream;
	'upstreams.alpine.list': Array<CloudsmithAlpineUpstream>;
	'upstreams.alpine.replace': CloudsmithAlpineUpstream;
	'upstreams.alpine.update': CloudsmithAlpineUpstream;
	'upstreams.cargo.create': CloudsmithCargoUpstream;
	'upstreams.cargo.delete': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'upstreams.cargo.get': CloudsmithCargoUpstream;
	'upstreams.cargo.list': Array<CloudsmithCargoUpstream>;
	'upstreams.cargo.replace': CloudsmithCargoUpstream;
	'upstreams.cargo.update': CloudsmithCargoUpstream;
	'upstreams.composer.create': CloudsmithComposerUpstream;
	'upstreams.composer.delete': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'upstreams.composer.get': CloudsmithComposerUpstream;
	'upstreams.composer.list': Array<CloudsmithComposerUpstream>;
	'upstreams.composer.replace': CloudsmithComposerUpstream;
	'upstreams.composer.update': CloudsmithComposerUpstream;
	'upstreams.conda.create': CloudsmithCondaUpstream;
	'upstreams.conda.delete': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'upstreams.conda.get': CloudsmithCondaUpstream;
	'upstreams.conda.list': Array<CloudsmithCondaUpstream>;
	'upstreams.conda.replace': CloudsmithCondaUpstream;
	'upstreams.conda.update': CloudsmithCondaUpstream;
	'upstreams.cran.create': CloudsmithCranUpstream;
	'upstreams.cran.delete': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'upstreams.cran.get': CloudsmithCranUpstream;
	'upstreams.cran.list': Array<CloudsmithCranUpstream>;
	'upstreams.cran.replace': CloudsmithCranUpstream;
	'upstreams.cran.update': CloudsmithCranUpstream;
	'upstreams.dart.create': CloudsmithDartUpstream;
	'upstreams.dart.delete': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'upstreams.dart.get': CloudsmithDartUpstream;
	'upstreams.dart.list': Array<CloudsmithDartUpstream>;
	'upstreams.dart.replace': CloudsmithDartUpstream;
	'upstreams.dart.update': CloudsmithDartUpstream;
	'upstreams.deb.create': CloudsmithDebUpstream;
	'upstreams.deb.delete': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'upstreams.deb.get': CloudsmithDebUpstream;
	'upstreams.deb.list': Array<CloudsmithDebUpstream>;
	'upstreams.deb.replace': CloudsmithDebUpstream;
	'upstreams.deb.update': CloudsmithDebUpstream;
	'upstreams.docker.create': CloudsmithDockerUpstream;
	'upstreams.docker.delete': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'upstreams.docker.get': CloudsmithDockerUpstream;
	'upstreams.docker.list': Array<CloudsmithDockerUpstream>;
	'upstreams.docker.replace': CloudsmithDockerUpstream;
	'upstreams.docker.update': CloudsmithDockerUpstream;
	'upstreams.generic.create': CloudsmithGenericUpstream;
	'upstreams.generic.delete': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'upstreams.generic.get': CloudsmithGenericUpstream;
	'upstreams.generic.list': Array<CloudsmithGenericUpstream>;
	'upstreams.generic.replace': CloudsmithGenericUpstream;
	'upstreams.generic.update': CloudsmithGenericUpstream;
	'upstreams.go.create': CloudsmithGoUpstream;
	'upstreams.go.delete': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'upstreams.go.get': CloudsmithGoUpstream;
	'upstreams.go.list': Array<CloudsmithGoUpstream>;
	'upstreams.go.replace': CloudsmithGoUpstream;
	'upstreams.go.update': CloudsmithGoUpstream;
	'upstreams.helm.create': CloudsmithHelmUpstream;
	'upstreams.helm.delete': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'upstreams.helm.get': CloudsmithHelmUpstream;
	'upstreams.helm.list': Array<CloudsmithHelmUpstream>;
	'upstreams.helm.replace': CloudsmithHelmUpstream;
	'upstreams.helm.update': CloudsmithHelmUpstream;
	'upstreams.hex.create': CloudsmithHexUpstream;
	'upstreams.hex.delete': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'upstreams.hex.get': CloudsmithHexUpstream;
	'upstreams.hex.list': Array<CloudsmithHexUpstream>;
	'upstreams.hex.replace': CloudsmithHexUpstream;
	'upstreams.hex.update': CloudsmithHexUpstream;
	'upstreams.huggingface.create': CloudsmithHuggingfaceUpstream;
	'upstreams.huggingface.delete': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'upstreams.huggingface.get': CloudsmithHuggingfaceUpstream;
	'upstreams.huggingface.list': Array<CloudsmithHuggingfaceUpstream>;
	'upstreams.huggingface.replace': CloudsmithHuggingfaceUpstream;
	'upstreams.huggingface.update': CloudsmithHuggingfaceUpstream;
	'upstreams.maven.create': CloudsmithMavenUpstream;
	'upstreams.maven.delete': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'upstreams.maven.get': CloudsmithMavenUpstream;
	'upstreams.maven.list': Array<CloudsmithMavenUpstream>;
	'upstreams.maven.replace': CloudsmithMavenUpstream;
	'upstreams.maven.update': CloudsmithMavenUpstream;
	'upstreams.nix.create': CloudsmithNixUpstream;
	'upstreams.nix.delete': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'upstreams.nix.get': CloudsmithNixUpstream;
	'upstreams.nix.list': Array<CloudsmithNixUpstream>;
	'upstreams.nix.replace': CloudsmithNixUpstream;
	'upstreams.nix.update': CloudsmithNixUpstream;
	'upstreams.npm.create': CloudsmithNpmUpstream;
	'upstreams.npm.delete': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'upstreams.npm.get': CloudsmithNpmUpstream;
	'upstreams.npm.list': Array<CloudsmithNpmUpstream>;
	'upstreams.npm.replace': CloudsmithNpmUpstream;
	'upstreams.npm.update': CloudsmithNpmUpstream;
	'upstreams.nuget.create': CloudsmithNugetUpstream;
	'upstreams.nuget.delete': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'upstreams.nuget.get': CloudsmithNugetUpstream;
	'upstreams.nuget.list': Array<CloudsmithNugetUpstream>;
	'upstreams.nuget.replace': CloudsmithNugetUpstream;
	'upstreams.nuget.update': CloudsmithNugetUpstream;
	'upstreams.python.create': CloudsmithPythonUpstream;
	'upstreams.python.delete': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'upstreams.python.get': CloudsmithPythonUpstream;
	'upstreams.python.list': Array<CloudsmithPythonUpstream>;
	'upstreams.python.replace': CloudsmithPythonUpstream;
	'upstreams.python.update': CloudsmithPythonUpstream;
	'upstreams.rpm.create': CloudsmithRpmUpstream;
	'upstreams.rpm.delete': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'upstreams.rpm.get': CloudsmithRpmUpstream;
	'upstreams.rpm.list': Array<CloudsmithRpmUpstream>;
	'upstreams.rpm.replace': CloudsmithRpmUpstream;
	'upstreams.rpm.update': CloudsmithRpmUpstream;
	'upstreams.ruby.create': CloudsmithRubyUpstream;
	'upstreams.ruby.delete': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'upstreams.ruby.get': CloudsmithRubyUpstream;
	'upstreams.ruby.list': Array<CloudsmithRubyUpstream>;
	'upstreams.ruby.replace': CloudsmithRubyUpstream;
	'upstreams.ruby.update': CloudsmithRubyUpstream;
	'upstreams.skills.create': CloudsmithSkillsUpstream;
	'upstreams.skills.delete': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'upstreams.skills.get': CloudsmithSkillsUpstream;
	'upstreams.skills.list': Array<CloudsmithSkillsUpstream>;
	'upstreams.skills.replace': CloudsmithSkillsUpstream;
	'upstreams.skills.update': CloudsmithSkillsUpstream;
	'upstreams.swift.create': CloudsmithSwiftUpstream;
	'upstreams.swift.delete': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'upstreams.swift.get': CloudsmithSwiftUpstream;
	'upstreams.swift.list': Array<CloudsmithSwiftUpstream>;
	'upstreams.swift.replace': CloudsmithSwiftUpstream;
	'upstreams.swift.update': CloudsmithSwiftUpstream;
	'user.apiKeys.create': CloudsmithUserAuthenticationToken;
	'user.apiKeys.list': {
		results?: Array<CloudsmithUserAuthenticationToken> | null;
	};
	'user.apiKeys.refresh': CloudsmithUserAuthenticationToken;
	'user.get': CloudsmithUserBrief;
	'users.getProfile': CloudsmithUserProfile;
	'vulnerablePackages.listForRepo': CloudsmithPaginatedWebPackageVulnerabilitySummaryList;
	'vulnerablePackages.listForWorkspace': CloudsmithPaginatedWebPackageVulnerabilitySummaryList;
	'webhooks.create': CloudsmithRepositoryWebhook;
	'webhooks.delete': {
		/** Cloudsmith accepted the call; it answered with no body. */
		success: true;
	};
	'webhooks.get': CloudsmithRepositoryWebhook;
	'webhooks.list': Array<CloudsmithRepositoryWebhook>;
	'webhooks.update': CloudsmithRepositoryWebhook;
	'workspaces.listDomains': CloudsmithPaginatedDomainList;
};
