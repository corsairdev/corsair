// Generated with endpoints/operation-types.ts from Cloudsmith's OpenAPI spec:
// one entry per operation in cloudsmith-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { cloudsmithSchemaEntry } from './openapi-schema';
import { createCloudsmithOperation as op } from './operations';

export const cloudsmithEndpointsNested = {
	analytics: {
		listPackageLogs: op('analytics.listPackageLogs'),
	},
	auditLog: {
		listForRepo: op('auditLog.listForRepo'),
		listForWorkspace: op('auditLog.listForWorkspace'),
	},
	badges: {
		getVersion: op('badges.getVersion'),
	},
	broadcasts: {
		createToken: op('broadcasts.createToken'),
	},
	distros: {
		get: op('distros.get'),
		list: op('distros.list'),
	},
	entitlements: {
		create: op('entitlements.create'),
		delete: op('entitlements.delete'),
		disable: op('entitlements.disable'),
		enable: op('entitlements.enable'),
		get: op('entitlements.get'),
		list: op('entitlements.list'),
		refresh: op('entitlements.refresh'),
		reset: op('entitlements.reset'),
		sync: op('entitlements.sync'),
		togglePrivateBroadcasts: op('entitlements.togglePrivateBroadcasts'),
		update: op('entitlements.update'),
	},
	files: {
		abort: op('files.abort'),
		complete: op('files.complete'),
		create: op('files.create'),
		getInfo: op('files.getInfo'),
		validate: op('files.validate'),
	},
	formats: {
		get: op('formats.get'),
		list: op('formats.list'),
	},
	metrics: {
		entitlements: {
			listForRepo: op('metrics.entitlements.listForRepo'),
			listForWorkspace: op('metrics.entitlements.listForWorkspace'),
		},
		packages: {
			list: op('metrics.packages.list'),
		},
	},
	namespaces: {
		get: op('namespaces.get'),
		list: op('namespaces.list'),
	},
	oidc: {
		exchangeToken: op('oidc.exchangeToken'),
	},
	orgs: {
		apiKeyRules: {
			create: op('orgs.apiKeyRules.create'),
			delete: op('orgs.apiKeyRules.delete'),
			get: op('orgs.apiKeyRules.get'),
			list: op('orgs.apiKeyRules.list'),
			replace: op('orgs.apiKeyRules.replace'),
			update: op('orgs.apiKeyRules.update'),
		},
		customDomains: {
			list: op('orgs.customDomains.list'),
		},
		delete: op('orgs.delete'),
		denyPolicies: {
			create: op('orgs.denyPolicies.create'),
			delete: op('orgs.denyPolicies.delete'),
			get: op('orgs.denyPolicies.get'),
			list: op('orgs.denyPolicies.list'),
			replace: op('orgs.denyPolicies.replace'),
			update: op('orgs.denyPolicies.update'),
		},
		get: op('orgs.get'),
		invites: {
			create: op('orgs.invites.create'),
			delete: op('orgs.invites.delete'),
			extend: op('orgs.invites.extend'),
			list: op('orgs.invites.list'),
			resend: op('orgs.invites.resend'),
			update: op('orgs.invites.update'),
		},
		licensePolicies: {
			create: op('orgs.licensePolicies.create'),
			delete: op('orgs.licensePolicies.delete'),
			get: op('orgs.licensePolicies.get'),
			list: op('orgs.licensePolicies.list'),
			replace: op('orgs.licensePolicies.replace'),
			update: op('orgs.licensePolicies.update'),
		},
		licensePolicyEvaluations: {
			create: op('orgs.licensePolicyEvaluations.create'),
			get: op('orgs.licensePolicyEvaluations.get'),
			list: op('orgs.licensePolicyEvaluations.list'),
		},
		licensePolicyViolations: {
			list: op('orgs.licensePolicyViolations.list'),
		},
		list: op('orgs.list'),
		members: {
			delete: op('orgs.members.delete'),
			get: op('orgs.members.get'),
			list: op('orgs.members.list'),
			refresh: op('orgs.members.refresh'),
			remove: op('orgs.members.remove'),
			update: op('orgs.members.update'),
			updateRole: op('orgs.members.updateRole'),
			updateVisibility: op('orgs.members.updateVisibility'),
		},
		oidcDynamicMappings: {
			get: op('orgs.oidcDynamicMappings.get'),
			list: op('orgs.oidcDynamicMappings.list'),
		},
		oidcProviders: {
			create: op('orgs.oidcProviders.create'),
			delete: op('orgs.oidcProviders.delete'),
			get: op('orgs.oidcProviders.get'),
			list: op('orgs.oidcProviders.list'),
			replace: op('orgs.oidcProviders.replace'),
			update: op('orgs.oidcProviders.update'),
		},
		samlAuthentication: {
			get: op('orgs.samlAuthentication.get'),
			update: op('orgs.samlAuthentication.update'),
		},
		samlGroupSync: {
			create: op('orgs.samlGroupSync.create'),
			delete: op('orgs.samlGroupSync.delete'),
			disable: op('orgs.samlGroupSync.disable'),
			enable: op('orgs.samlGroupSync.enable'),
			getStatus: op('orgs.samlGroupSync.getStatus'),
			list: op('orgs.samlGroupSync.list'),
		},
		services: {
			create: op('orgs.services.create'),
			delete: op('orgs.services.delete'),
			get: op('orgs.services.get'),
			list: op('orgs.services.list'),
			refresh: op('orgs.services.refresh'),
			update: op('orgs.services.update'),
		},
		teamMembers: {
			add: op('orgs.teamMembers.add'),
			list: op('orgs.teamMembers.list'),
			replace: op('orgs.teamMembers.replace'),
		},
		teams: {
			create: op('orgs.teams.create'),
			delete: op('orgs.teams.delete'),
			get: op('orgs.teams.get'),
			list: op('orgs.teams.list'),
			update: op('orgs.teams.update'),
		},
		usageLimits: {
			get: op('orgs.usageLimits.get'),
			update: op('orgs.usageLimits.update'),
		},
		vulnerabilityPolicies: {
			create: op('orgs.vulnerabilityPolicies.create'),
			delete: op('orgs.vulnerabilityPolicies.delete'),
			get: op('orgs.vulnerabilityPolicies.get'),
			list: op('orgs.vulnerabilityPolicies.list'),
			replace: op('orgs.vulnerabilityPolicies.replace'),
			update: op('orgs.vulnerabilityPolicies.update'),
		},
		vulnerabilityPolicyEvaluations: {
			create: op('orgs.vulnerabilityPolicyEvaluations.create'),
			get: op('orgs.vulnerabilityPolicyEvaluations.get'),
			list: op('orgs.vulnerabilityPolicyEvaluations.list'),
		},
		vulnerabilityPolicyViolations: {
			list: op('orgs.vulnerabilityPolicyViolations.list'),
		},
	},
	packageMetadata: {
		create: op('packageMetadata.create'),
		delete: op('packageMetadata.delete'),
		get: op('packageMetadata.get'),
		list: op('packageMetadata.list'),
		update: op('packageMetadata.update'),
		validate: op('packageMetadata.validate'),
	},
	packages: {
		bulkAction: op('packages.bulkAction'),
		copy: op('packages.copy'),
		delete: op('packages.delete'),
		get: op('packages.get'),
		getStatus: op('packages.getStatus'),
		getVulnerabilityCounts: op('packages.getVulnerabilityCounts'),
		groups: {
			list: op('packages.groups.list'),
		},
		list: op('packages.list'),
		listDependencies: op('packages.listDependencies'),
		listVulnerabilities: op('packages.listVulnerabilities'),
		move: op('packages.move'),
		quarantine: op('packages.quarantine'),
		resync: op('packages.resync'),
		tag: op('packages.tag'),
		updateLicense: op('packages.updateLicense'),
		upload: {
			alpine: op('packages.upload.alpine'),
			cargo: op('packages.upload.cargo'),
			cocoapods: op('packages.upload.cocoapods'),
			composer: op('packages.upload.composer'),
			conan: op('packages.upload.conan'),
			conda: op('packages.upload.conda'),
			cran: op('packages.upload.cran'),
			dart: op('packages.upload.dart'),
			deb: op('packages.upload.deb'),
			docker: op('packages.upload.docker'),
			generic: op('packages.upload.generic'),
			go: op('packages.upload.go'),
			helm: op('packages.upload.helm'),
			hex: op('packages.upload.hex'),
			huggingface: op('packages.upload.huggingface'),
			luarocks: op('packages.upload.luarocks'),
			maven: op('packages.upload.maven'),
			mcp: op('packages.upload.mcp'),
			nix: op('packages.upload.nix'),
			npm: op('packages.upload.npm'),
			nuget: op('packages.upload.nuget'),
			p2: op('packages.upload.p2'),
			python: op('packages.upload.python'),
			raw: op('packages.upload.raw'),
			rpm: op('packages.upload.rpm'),
			ruby: op('packages.upload.ruby'),
			skills: op('packages.upload.skills'),
			swift: op('packages.upload.swift'),
			terraform: op('packages.upload.terraform'),
			vagrant: op('packages.upload.vagrant'),
		},
		validateUpload: {
			alpine: op('packages.validateUpload.alpine'),
			cargo: op('packages.validateUpload.cargo'),
			cocoapods: op('packages.validateUpload.cocoapods'),
			composer: op('packages.validateUpload.composer'),
			conan: op('packages.validateUpload.conan'),
			conda: op('packages.validateUpload.conda'),
			cran: op('packages.validateUpload.cran'),
			dart: op('packages.validateUpload.dart'),
			deb: op('packages.validateUpload.deb'),
			docker: op('packages.validateUpload.docker'),
			generic: op('packages.validateUpload.generic'),
			go: op('packages.validateUpload.go'),
			helm: op('packages.validateUpload.helm'),
			hex: op('packages.validateUpload.hex'),
			huggingface: op('packages.validateUpload.huggingface'),
			luarocks: op('packages.validateUpload.luarocks'),
			maven: op('packages.validateUpload.maven'),
			mcp: op('packages.validateUpload.mcp'),
			nix: op('packages.validateUpload.nix'),
			npm: op('packages.validateUpload.npm'),
			nuget: op('packages.validateUpload.nuget'),
			p2: op('packages.validateUpload.p2'),
			python: op('packages.validateUpload.python'),
			raw: op('packages.validateUpload.raw'),
			rpm: op('packages.validateUpload.rpm'),
			ruby: op('packages.validateUpload.ruby'),
			skills: op('packages.validateUpload.skills'),
			swift: op('packages.validateUpload.swift'),
			terraform: op('packages.validateUpload.terraform'),
			vagrant: op('packages.validateUpload.vagrant'),
		},
	},
	policies: {
		actions: {
			create: op('policies.actions.create'),
			delete: op('policies.actions.delete'),
			get: op('policies.actions.get'),
			list: op('policies.actions.list'),
			replace: op('policies.actions.replace'),
			update: op('policies.actions.update'),
		},
		create: op('policies.create'),
		decisionLogs: {
			get: op('policies.decisionLogs.get'),
			list: op('policies.decisionLogs.list'),
		},
		delete: op('policies.delete'),
		get: op('policies.get'),
		list: op('policies.list'),
		replace: op('policies.replace'),
		simulate: op('policies.simulate'),
		update: op('policies.update'),
		validate: op('policies.validate'),
	},
	quota: {
		get: op('quota.get'),
		getHistory: op('quota.getHistory'),
		getOpenSource: op('quota.getOpenSource'),
		getOpenSourceHistory: op('quota.getOpenSourceHistory'),
	},
	rateLimits: {
		get: op('rateLimits.get'),
	},
	recycleBin: {
		action: op('recycleBin.action'),
		list: op('recycleBin.list'),
	},
	repos: {
		connected: {
			create: op('repos.connected.create'),
			delete: op('repos.connected.delete'),
			get: op('repos.connected.get'),
			list: op('repos.connected.list'),
			replace: op('repos.connected.replace'),
			update: op('repos.connected.update'),
		},
		create: op('repos.create'),
		delete: op('repos.delete'),
		ecdsaKey: {
			get: op('repos.ecdsaKey.get'),
			regenerate: op('repos.ecdsaKey.regenerate'),
			set: op('repos.ecdsaKey.set'),
		},
		ed25519Key: {
			get: op('repos.ed25519Key.get'),
			regenerate: op('repos.ed25519Key.regenerate'),
			set: op('repos.ed25519Key.set'),
		},
		geoip: {
			disable: op('repos.geoip.disable'),
			enable: op('repos.geoip.enable'),
			get: op('repos.geoip.get'),
			getStatus: op('repos.geoip.getStatus'),
			replace: op('repos.geoip.replace'),
			test: op('repos.geoip.test'),
			update: op('repos.geoip.update'),
		},
		get: op('repos.get'),
		gpgKey: {
			get: op('repos.gpgKey.get'),
			regenerate: op('repos.gpgKey.regenerate'),
			set: op('repos.gpgKey.set'),
		},
		list: op('repos.list'),
		listForWorkspace: op('repos.listForWorkspace'),
		privileges: {
			list: op('repos.privileges.list'),
			replace: op('repos.privileges.replace'),
			update: op('repos.privileges.update'),
		},
		retention: {
			get: op('repos.retention.get'),
			update: op('repos.retention.update'),
		},
		rsaKey: {
			get: op('repos.rsaKey.get'),
			regenerate: op('repos.rsaKey.regenerate'),
			set: op('repos.rsaKey.set'),
		},
		transferRegion: op('repos.transferRegion'),
		update: op('repos.update'),
		x509EcdsaCertificate: {
			get: op('repos.x509EcdsaCertificate.get'),
		},
		x509RsaCertificate: {
			get: op('repos.x509RsaCertificate.get'),
		},
	},
	status: {
		check: op('status.check'),
	},
	storageRegions: {
		get: op('storageRegions.get'),
		list: op('storageRegions.list'),
	},
	upstreams: {
		alpine: {
			create: op('upstreams.alpine.create'),
			delete: op('upstreams.alpine.delete'),
			get: op('upstreams.alpine.get'),
			list: op('upstreams.alpine.list'),
			replace: op('upstreams.alpine.replace'),
			update: op('upstreams.alpine.update'),
		},
		cargo: {
			create: op('upstreams.cargo.create'),
			delete: op('upstreams.cargo.delete'),
			get: op('upstreams.cargo.get'),
			list: op('upstreams.cargo.list'),
			replace: op('upstreams.cargo.replace'),
			update: op('upstreams.cargo.update'),
		},
		composer: {
			create: op('upstreams.composer.create'),
			delete: op('upstreams.composer.delete'),
			get: op('upstreams.composer.get'),
			list: op('upstreams.composer.list'),
			replace: op('upstreams.composer.replace'),
			update: op('upstreams.composer.update'),
		},
		conda: {
			create: op('upstreams.conda.create'),
			delete: op('upstreams.conda.delete'),
			get: op('upstreams.conda.get'),
			list: op('upstreams.conda.list'),
			replace: op('upstreams.conda.replace'),
			update: op('upstreams.conda.update'),
		},
		cran: {
			create: op('upstreams.cran.create'),
			delete: op('upstreams.cran.delete'),
			get: op('upstreams.cran.get'),
			list: op('upstreams.cran.list'),
			replace: op('upstreams.cran.replace'),
			update: op('upstreams.cran.update'),
		},
		dart: {
			create: op('upstreams.dart.create'),
			delete: op('upstreams.dart.delete'),
			get: op('upstreams.dart.get'),
			list: op('upstreams.dart.list'),
			replace: op('upstreams.dart.replace'),
			update: op('upstreams.dart.update'),
		},
		deb: {
			create: op('upstreams.deb.create'),
			delete: op('upstreams.deb.delete'),
			get: op('upstreams.deb.get'),
			list: op('upstreams.deb.list'),
			replace: op('upstreams.deb.replace'),
			update: op('upstreams.deb.update'),
		},
		docker: {
			create: op('upstreams.docker.create'),
			delete: op('upstreams.docker.delete'),
			get: op('upstreams.docker.get'),
			list: op('upstreams.docker.list'),
			replace: op('upstreams.docker.replace'),
			update: op('upstreams.docker.update'),
		},
		generic: {
			create: op('upstreams.generic.create'),
			delete: op('upstreams.generic.delete'),
			get: op('upstreams.generic.get'),
			list: op('upstreams.generic.list'),
			replace: op('upstreams.generic.replace'),
			update: op('upstreams.generic.update'),
		},
		go: {
			create: op('upstreams.go.create'),
			delete: op('upstreams.go.delete'),
			get: op('upstreams.go.get'),
			list: op('upstreams.go.list'),
			replace: op('upstreams.go.replace'),
			update: op('upstreams.go.update'),
		},
		helm: {
			create: op('upstreams.helm.create'),
			delete: op('upstreams.helm.delete'),
			get: op('upstreams.helm.get'),
			list: op('upstreams.helm.list'),
			replace: op('upstreams.helm.replace'),
			update: op('upstreams.helm.update'),
		},
		hex: {
			create: op('upstreams.hex.create'),
			delete: op('upstreams.hex.delete'),
			get: op('upstreams.hex.get'),
			list: op('upstreams.hex.list'),
			replace: op('upstreams.hex.replace'),
			update: op('upstreams.hex.update'),
		},
		huggingface: {
			create: op('upstreams.huggingface.create'),
			delete: op('upstreams.huggingface.delete'),
			get: op('upstreams.huggingface.get'),
			list: op('upstreams.huggingface.list'),
			replace: op('upstreams.huggingface.replace'),
			update: op('upstreams.huggingface.update'),
		},
		maven: {
			create: op('upstreams.maven.create'),
			delete: op('upstreams.maven.delete'),
			get: op('upstreams.maven.get'),
			list: op('upstreams.maven.list'),
			replace: op('upstreams.maven.replace'),
			update: op('upstreams.maven.update'),
		},
		nix: {
			create: op('upstreams.nix.create'),
			delete: op('upstreams.nix.delete'),
			get: op('upstreams.nix.get'),
			list: op('upstreams.nix.list'),
			replace: op('upstreams.nix.replace'),
			update: op('upstreams.nix.update'),
		},
		npm: {
			create: op('upstreams.npm.create'),
			delete: op('upstreams.npm.delete'),
			get: op('upstreams.npm.get'),
			list: op('upstreams.npm.list'),
			replace: op('upstreams.npm.replace'),
			update: op('upstreams.npm.update'),
		},
		nuget: {
			create: op('upstreams.nuget.create'),
			delete: op('upstreams.nuget.delete'),
			get: op('upstreams.nuget.get'),
			list: op('upstreams.nuget.list'),
			replace: op('upstreams.nuget.replace'),
			update: op('upstreams.nuget.update'),
		},
		python: {
			create: op('upstreams.python.create'),
			delete: op('upstreams.python.delete'),
			get: op('upstreams.python.get'),
			list: op('upstreams.python.list'),
			replace: op('upstreams.python.replace'),
			update: op('upstreams.python.update'),
		},
		rpm: {
			create: op('upstreams.rpm.create'),
			delete: op('upstreams.rpm.delete'),
			get: op('upstreams.rpm.get'),
			list: op('upstreams.rpm.list'),
			replace: op('upstreams.rpm.replace'),
			update: op('upstreams.rpm.update'),
		},
		ruby: {
			create: op('upstreams.ruby.create'),
			delete: op('upstreams.ruby.delete'),
			get: op('upstreams.ruby.get'),
			list: op('upstreams.ruby.list'),
			replace: op('upstreams.ruby.replace'),
			update: op('upstreams.ruby.update'),
		},
		skills: {
			create: op('upstreams.skills.create'),
			delete: op('upstreams.skills.delete'),
			get: op('upstreams.skills.get'),
			list: op('upstreams.skills.list'),
			replace: op('upstreams.skills.replace'),
			update: op('upstreams.skills.update'),
		},
		swift: {
			create: op('upstreams.swift.create'),
			delete: op('upstreams.swift.delete'),
			get: op('upstreams.swift.get'),
			list: op('upstreams.swift.list'),
			replace: op('upstreams.swift.replace'),
			update: op('upstreams.swift.update'),
		},
	},
	user: {
		apiKeys: {
			create: op('user.apiKeys.create'),
			list: op('user.apiKeys.list'),
			refresh: op('user.apiKeys.refresh'),
		},
		get: op('user.get'),
	},
	users: {
		getProfile: op('users.getProfile'),
	},
	vulnerablePackages: {
		listForRepo: op('vulnerablePackages.listForRepo'),
		listForWorkspace: op('vulnerablePackages.listForWorkspace'),
	},
	webhooks: {
		create: op('webhooks.create'),
		delete: op('webhooks.delete'),
		get: op('webhooks.get'),
		list: op('webhooks.list'),
		update: op('webhooks.update'),
	},
	workspaces: {
		listDomains: op('workspaces.listDomains'),
	},
} as const;

export const cloudsmithEndpointSchemas = {
	'analytics.listPackageLogs': cloudsmithSchemaEntry(
		'analytics.listPackageLogs',
	),
	'auditLog.listForRepo': cloudsmithSchemaEntry('auditLog.listForRepo'),
	'auditLog.listForWorkspace': cloudsmithSchemaEntry(
		'auditLog.listForWorkspace',
	),
	'badges.getVersion': cloudsmithSchemaEntry('badges.getVersion'),
	'broadcasts.createToken': cloudsmithSchemaEntry('broadcasts.createToken'),
	'distros.get': cloudsmithSchemaEntry('distros.get'),
	'distros.list': cloudsmithSchemaEntry('distros.list'),
	'entitlements.create': cloudsmithSchemaEntry('entitlements.create'),
	'entitlements.delete': cloudsmithSchemaEntry('entitlements.delete'),
	'entitlements.disable': cloudsmithSchemaEntry('entitlements.disable'),
	'entitlements.enable': cloudsmithSchemaEntry('entitlements.enable'),
	'entitlements.get': cloudsmithSchemaEntry('entitlements.get'),
	'entitlements.list': cloudsmithSchemaEntry('entitlements.list'),
	'entitlements.refresh': cloudsmithSchemaEntry('entitlements.refresh'),
	'entitlements.reset': cloudsmithSchemaEntry('entitlements.reset'),
	'entitlements.sync': cloudsmithSchemaEntry('entitlements.sync'),
	'entitlements.togglePrivateBroadcasts': cloudsmithSchemaEntry(
		'entitlements.togglePrivateBroadcasts',
	),
	'entitlements.update': cloudsmithSchemaEntry('entitlements.update'),
	'files.abort': cloudsmithSchemaEntry('files.abort'),
	'files.complete': cloudsmithSchemaEntry('files.complete'),
	'files.create': cloudsmithSchemaEntry('files.create'),
	'files.getInfo': cloudsmithSchemaEntry('files.getInfo'),
	'files.validate': cloudsmithSchemaEntry('files.validate'),
	'formats.get': cloudsmithSchemaEntry('formats.get'),
	'formats.list': cloudsmithSchemaEntry('formats.list'),
	'metrics.entitlements.listForRepo': cloudsmithSchemaEntry(
		'metrics.entitlements.listForRepo',
	),
	'metrics.entitlements.listForWorkspace': cloudsmithSchemaEntry(
		'metrics.entitlements.listForWorkspace',
	),
	'metrics.packages.list': cloudsmithSchemaEntry('metrics.packages.list'),
	'namespaces.get': cloudsmithSchemaEntry('namespaces.get'),
	'namespaces.list': cloudsmithSchemaEntry('namespaces.list'),
	'oidc.exchangeToken': cloudsmithSchemaEntry('oidc.exchangeToken'),
	'orgs.apiKeyRules.create': cloudsmithSchemaEntry('orgs.apiKeyRules.create'),
	'orgs.apiKeyRules.delete': cloudsmithSchemaEntry('orgs.apiKeyRules.delete'),
	'orgs.apiKeyRules.get': cloudsmithSchemaEntry('orgs.apiKeyRules.get'),
	'orgs.apiKeyRules.list': cloudsmithSchemaEntry('orgs.apiKeyRules.list'),
	'orgs.apiKeyRules.replace': cloudsmithSchemaEntry('orgs.apiKeyRules.replace'),
	'orgs.apiKeyRules.update': cloudsmithSchemaEntry('orgs.apiKeyRules.update'),
	'orgs.customDomains.list': cloudsmithSchemaEntry('orgs.customDomains.list'),
	'orgs.delete': cloudsmithSchemaEntry('orgs.delete'),
	'orgs.denyPolicies.create': cloudsmithSchemaEntry('orgs.denyPolicies.create'),
	'orgs.denyPolicies.delete': cloudsmithSchemaEntry('orgs.denyPolicies.delete'),
	'orgs.denyPolicies.get': cloudsmithSchemaEntry('orgs.denyPolicies.get'),
	'orgs.denyPolicies.list': cloudsmithSchemaEntry('orgs.denyPolicies.list'),
	'orgs.denyPolicies.replace': cloudsmithSchemaEntry(
		'orgs.denyPolicies.replace',
	),
	'orgs.denyPolicies.update': cloudsmithSchemaEntry('orgs.denyPolicies.update'),
	'orgs.get': cloudsmithSchemaEntry('orgs.get'),
	'orgs.invites.create': cloudsmithSchemaEntry('orgs.invites.create'),
	'orgs.invites.delete': cloudsmithSchemaEntry('orgs.invites.delete'),
	'orgs.invites.extend': cloudsmithSchemaEntry('orgs.invites.extend'),
	'orgs.invites.list': cloudsmithSchemaEntry('orgs.invites.list'),
	'orgs.invites.resend': cloudsmithSchemaEntry('orgs.invites.resend'),
	'orgs.invites.update': cloudsmithSchemaEntry('orgs.invites.update'),
	'orgs.licensePolicies.create': cloudsmithSchemaEntry(
		'orgs.licensePolicies.create',
	),
	'orgs.licensePolicies.delete': cloudsmithSchemaEntry(
		'orgs.licensePolicies.delete',
	),
	'orgs.licensePolicies.get': cloudsmithSchemaEntry('orgs.licensePolicies.get'),
	'orgs.licensePolicies.list': cloudsmithSchemaEntry(
		'orgs.licensePolicies.list',
	),
	'orgs.licensePolicies.replace': cloudsmithSchemaEntry(
		'orgs.licensePolicies.replace',
	),
	'orgs.licensePolicies.update': cloudsmithSchemaEntry(
		'orgs.licensePolicies.update',
	),
	'orgs.licensePolicyEvaluations.create': cloudsmithSchemaEntry(
		'orgs.licensePolicyEvaluations.create',
	),
	'orgs.licensePolicyEvaluations.get': cloudsmithSchemaEntry(
		'orgs.licensePolicyEvaluations.get',
	),
	'orgs.licensePolicyEvaluations.list': cloudsmithSchemaEntry(
		'orgs.licensePolicyEvaluations.list',
	),
	'orgs.licensePolicyViolations.list': cloudsmithSchemaEntry(
		'orgs.licensePolicyViolations.list',
	),
	'orgs.list': cloudsmithSchemaEntry('orgs.list'),
	'orgs.members.delete': cloudsmithSchemaEntry('orgs.members.delete'),
	'orgs.members.get': cloudsmithSchemaEntry('orgs.members.get'),
	'orgs.members.list': cloudsmithSchemaEntry('orgs.members.list'),
	'orgs.members.refresh': cloudsmithSchemaEntry('orgs.members.refresh'),
	'orgs.members.remove': cloudsmithSchemaEntry('orgs.members.remove'),
	'orgs.members.update': cloudsmithSchemaEntry('orgs.members.update'),
	'orgs.members.updateRole': cloudsmithSchemaEntry('orgs.members.updateRole'),
	'orgs.members.updateVisibility': cloudsmithSchemaEntry(
		'orgs.members.updateVisibility',
	),
	'orgs.oidcDynamicMappings.get': cloudsmithSchemaEntry(
		'orgs.oidcDynamicMappings.get',
	),
	'orgs.oidcDynamicMappings.list': cloudsmithSchemaEntry(
		'orgs.oidcDynamicMappings.list',
	),
	'orgs.oidcProviders.create': cloudsmithSchemaEntry(
		'orgs.oidcProviders.create',
	),
	'orgs.oidcProviders.delete': cloudsmithSchemaEntry(
		'orgs.oidcProviders.delete',
	),
	'orgs.oidcProviders.get': cloudsmithSchemaEntry('orgs.oidcProviders.get'),
	'orgs.oidcProviders.list': cloudsmithSchemaEntry('orgs.oidcProviders.list'),
	'orgs.oidcProviders.replace': cloudsmithSchemaEntry(
		'orgs.oidcProviders.replace',
	),
	'orgs.oidcProviders.update': cloudsmithSchemaEntry(
		'orgs.oidcProviders.update',
	),
	'orgs.samlAuthentication.get': cloudsmithSchemaEntry(
		'orgs.samlAuthentication.get',
	),
	'orgs.samlAuthentication.update': cloudsmithSchemaEntry(
		'orgs.samlAuthentication.update',
	),
	'orgs.samlGroupSync.create': cloudsmithSchemaEntry(
		'orgs.samlGroupSync.create',
	),
	'orgs.samlGroupSync.delete': cloudsmithSchemaEntry(
		'orgs.samlGroupSync.delete',
	),
	'orgs.samlGroupSync.disable': cloudsmithSchemaEntry(
		'orgs.samlGroupSync.disable',
	),
	'orgs.samlGroupSync.enable': cloudsmithSchemaEntry(
		'orgs.samlGroupSync.enable',
	),
	'orgs.samlGroupSync.getStatus': cloudsmithSchemaEntry(
		'orgs.samlGroupSync.getStatus',
	),
	'orgs.samlGroupSync.list': cloudsmithSchemaEntry('orgs.samlGroupSync.list'),
	'orgs.services.create': cloudsmithSchemaEntry('orgs.services.create'),
	'orgs.services.delete': cloudsmithSchemaEntry('orgs.services.delete'),
	'orgs.services.get': cloudsmithSchemaEntry('orgs.services.get'),
	'orgs.services.list': cloudsmithSchemaEntry('orgs.services.list'),
	'orgs.services.refresh': cloudsmithSchemaEntry('orgs.services.refresh'),
	'orgs.services.update': cloudsmithSchemaEntry('orgs.services.update'),
	'orgs.teamMembers.add': cloudsmithSchemaEntry('orgs.teamMembers.add'),
	'orgs.teamMembers.list': cloudsmithSchemaEntry('orgs.teamMembers.list'),
	'orgs.teamMembers.replace': cloudsmithSchemaEntry('orgs.teamMembers.replace'),
	'orgs.teams.create': cloudsmithSchemaEntry('orgs.teams.create'),
	'orgs.teams.delete': cloudsmithSchemaEntry('orgs.teams.delete'),
	'orgs.teams.get': cloudsmithSchemaEntry('orgs.teams.get'),
	'orgs.teams.list': cloudsmithSchemaEntry('orgs.teams.list'),
	'orgs.teams.update': cloudsmithSchemaEntry('orgs.teams.update'),
	'orgs.usageLimits.get': cloudsmithSchemaEntry('orgs.usageLimits.get'),
	'orgs.usageLimits.update': cloudsmithSchemaEntry('orgs.usageLimits.update'),
	'orgs.vulnerabilityPolicies.create': cloudsmithSchemaEntry(
		'orgs.vulnerabilityPolicies.create',
	),
	'orgs.vulnerabilityPolicies.delete': cloudsmithSchemaEntry(
		'orgs.vulnerabilityPolicies.delete',
	),
	'orgs.vulnerabilityPolicies.get': cloudsmithSchemaEntry(
		'orgs.vulnerabilityPolicies.get',
	),
	'orgs.vulnerabilityPolicies.list': cloudsmithSchemaEntry(
		'orgs.vulnerabilityPolicies.list',
	),
	'orgs.vulnerabilityPolicies.replace': cloudsmithSchemaEntry(
		'orgs.vulnerabilityPolicies.replace',
	),
	'orgs.vulnerabilityPolicies.update': cloudsmithSchemaEntry(
		'orgs.vulnerabilityPolicies.update',
	),
	'orgs.vulnerabilityPolicyEvaluations.create': cloudsmithSchemaEntry(
		'orgs.vulnerabilityPolicyEvaluations.create',
	),
	'orgs.vulnerabilityPolicyEvaluations.get': cloudsmithSchemaEntry(
		'orgs.vulnerabilityPolicyEvaluations.get',
	),
	'orgs.vulnerabilityPolicyEvaluations.list': cloudsmithSchemaEntry(
		'orgs.vulnerabilityPolicyEvaluations.list',
	),
	'orgs.vulnerabilityPolicyViolations.list': cloudsmithSchemaEntry(
		'orgs.vulnerabilityPolicyViolations.list',
	),
	'packageMetadata.create': cloudsmithSchemaEntry('packageMetadata.create'),
	'packageMetadata.delete': cloudsmithSchemaEntry('packageMetadata.delete'),
	'packageMetadata.get': cloudsmithSchemaEntry('packageMetadata.get'),
	'packageMetadata.list': cloudsmithSchemaEntry('packageMetadata.list'),
	'packageMetadata.update': cloudsmithSchemaEntry('packageMetadata.update'),
	'packageMetadata.validate': cloudsmithSchemaEntry('packageMetadata.validate'),
	'packages.bulkAction': cloudsmithSchemaEntry('packages.bulkAction'),
	'packages.copy': cloudsmithSchemaEntry('packages.copy'),
	'packages.delete': cloudsmithSchemaEntry('packages.delete'),
	'packages.get': cloudsmithSchemaEntry('packages.get'),
	'packages.getStatus': cloudsmithSchemaEntry('packages.getStatus'),
	'packages.getVulnerabilityCounts': cloudsmithSchemaEntry(
		'packages.getVulnerabilityCounts',
	),
	'packages.groups.list': cloudsmithSchemaEntry('packages.groups.list'),
	'packages.list': cloudsmithSchemaEntry('packages.list'),
	'packages.listDependencies': cloudsmithSchemaEntry(
		'packages.listDependencies',
	),
	'packages.listVulnerabilities': cloudsmithSchemaEntry(
		'packages.listVulnerabilities',
	),
	'packages.move': cloudsmithSchemaEntry('packages.move'),
	'packages.quarantine': cloudsmithSchemaEntry('packages.quarantine'),
	'packages.resync': cloudsmithSchemaEntry('packages.resync'),
	'packages.tag': cloudsmithSchemaEntry('packages.tag'),
	'packages.updateLicense': cloudsmithSchemaEntry('packages.updateLicense'),
	'packages.upload.alpine': cloudsmithSchemaEntry('packages.upload.alpine'),
	'packages.upload.cargo': cloudsmithSchemaEntry('packages.upload.cargo'),
	'packages.upload.cocoapods': cloudsmithSchemaEntry(
		'packages.upload.cocoapods',
	),
	'packages.upload.composer': cloudsmithSchemaEntry('packages.upload.composer'),
	'packages.upload.conan': cloudsmithSchemaEntry('packages.upload.conan'),
	'packages.upload.conda': cloudsmithSchemaEntry('packages.upload.conda'),
	'packages.upload.cran': cloudsmithSchemaEntry('packages.upload.cran'),
	'packages.upload.dart': cloudsmithSchemaEntry('packages.upload.dart'),
	'packages.upload.deb': cloudsmithSchemaEntry('packages.upload.deb'),
	'packages.upload.docker': cloudsmithSchemaEntry('packages.upload.docker'),
	'packages.upload.generic': cloudsmithSchemaEntry('packages.upload.generic'),
	'packages.upload.go': cloudsmithSchemaEntry('packages.upload.go'),
	'packages.upload.helm': cloudsmithSchemaEntry('packages.upload.helm'),
	'packages.upload.hex': cloudsmithSchemaEntry('packages.upload.hex'),
	'packages.upload.huggingface': cloudsmithSchemaEntry(
		'packages.upload.huggingface',
	),
	'packages.upload.luarocks': cloudsmithSchemaEntry('packages.upload.luarocks'),
	'packages.upload.maven': cloudsmithSchemaEntry('packages.upload.maven'),
	'packages.upload.mcp': cloudsmithSchemaEntry('packages.upload.mcp'),
	'packages.upload.nix': cloudsmithSchemaEntry('packages.upload.nix'),
	'packages.upload.npm': cloudsmithSchemaEntry('packages.upload.npm'),
	'packages.upload.nuget': cloudsmithSchemaEntry('packages.upload.nuget'),
	'packages.upload.p2': cloudsmithSchemaEntry('packages.upload.p2'),
	'packages.upload.python': cloudsmithSchemaEntry('packages.upload.python'),
	'packages.upload.raw': cloudsmithSchemaEntry('packages.upload.raw'),
	'packages.upload.rpm': cloudsmithSchemaEntry('packages.upload.rpm'),
	'packages.upload.ruby': cloudsmithSchemaEntry('packages.upload.ruby'),
	'packages.upload.skills': cloudsmithSchemaEntry('packages.upload.skills'),
	'packages.upload.swift': cloudsmithSchemaEntry('packages.upload.swift'),
	'packages.upload.terraform': cloudsmithSchemaEntry(
		'packages.upload.terraform',
	),
	'packages.upload.vagrant': cloudsmithSchemaEntry('packages.upload.vagrant'),
	'packages.validateUpload.alpine': cloudsmithSchemaEntry(
		'packages.validateUpload.alpine',
	),
	'packages.validateUpload.cargo': cloudsmithSchemaEntry(
		'packages.validateUpload.cargo',
	),
	'packages.validateUpload.cocoapods': cloudsmithSchemaEntry(
		'packages.validateUpload.cocoapods',
	),
	'packages.validateUpload.composer': cloudsmithSchemaEntry(
		'packages.validateUpload.composer',
	),
	'packages.validateUpload.conan': cloudsmithSchemaEntry(
		'packages.validateUpload.conan',
	),
	'packages.validateUpload.conda': cloudsmithSchemaEntry(
		'packages.validateUpload.conda',
	),
	'packages.validateUpload.cran': cloudsmithSchemaEntry(
		'packages.validateUpload.cran',
	),
	'packages.validateUpload.dart': cloudsmithSchemaEntry(
		'packages.validateUpload.dart',
	),
	'packages.validateUpload.deb': cloudsmithSchemaEntry(
		'packages.validateUpload.deb',
	),
	'packages.validateUpload.docker': cloudsmithSchemaEntry(
		'packages.validateUpload.docker',
	),
	'packages.validateUpload.generic': cloudsmithSchemaEntry(
		'packages.validateUpload.generic',
	),
	'packages.validateUpload.go': cloudsmithSchemaEntry(
		'packages.validateUpload.go',
	),
	'packages.validateUpload.helm': cloudsmithSchemaEntry(
		'packages.validateUpload.helm',
	),
	'packages.validateUpload.hex': cloudsmithSchemaEntry(
		'packages.validateUpload.hex',
	),
	'packages.validateUpload.huggingface': cloudsmithSchemaEntry(
		'packages.validateUpload.huggingface',
	),
	'packages.validateUpload.luarocks': cloudsmithSchemaEntry(
		'packages.validateUpload.luarocks',
	),
	'packages.validateUpload.maven': cloudsmithSchemaEntry(
		'packages.validateUpload.maven',
	),
	'packages.validateUpload.mcp': cloudsmithSchemaEntry(
		'packages.validateUpload.mcp',
	),
	'packages.validateUpload.nix': cloudsmithSchemaEntry(
		'packages.validateUpload.nix',
	),
	'packages.validateUpload.npm': cloudsmithSchemaEntry(
		'packages.validateUpload.npm',
	),
	'packages.validateUpload.nuget': cloudsmithSchemaEntry(
		'packages.validateUpload.nuget',
	),
	'packages.validateUpload.p2': cloudsmithSchemaEntry(
		'packages.validateUpload.p2',
	),
	'packages.validateUpload.python': cloudsmithSchemaEntry(
		'packages.validateUpload.python',
	),
	'packages.validateUpload.raw': cloudsmithSchemaEntry(
		'packages.validateUpload.raw',
	),
	'packages.validateUpload.rpm': cloudsmithSchemaEntry(
		'packages.validateUpload.rpm',
	),
	'packages.validateUpload.ruby': cloudsmithSchemaEntry(
		'packages.validateUpload.ruby',
	),
	'packages.validateUpload.skills': cloudsmithSchemaEntry(
		'packages.validateUpload.skills',
	),
	'packages.validateUpload.swift': cloudsmithSchemaEntry(
		'packages.validateUpload.swift',
	),
	'packages.validateUpload.terraform': cloudsmithSchemaEntry(
		'packages.validateUpload.terraform',
	),
	'packages.validateUpload.vagrant': cloudsmithSchemaEntry(
		'packages.validateUpload.vagrant',
	),
	'policies.actions.create': cloudsmithSchemaEntry('policies.actions.create'),
	'policies.actions.delete': cloudsmithSchemaEntry('policies.actions.delete'),
	'policies.actions.get': cloudsmithSchemaEntry('policies.actions.get'),
	'policies.actions.list': cloudsmithSchemaEntry('policies.actions.list'),
	'policies.actions.replace': cloudsmithSchemaEntry('policies.actions.replace'),
	'policies.actions.update': cloudsmithSchemaEntry('policies.actions.update'),
	'policies.create': cloudsmithSchemaEntry('policies.create'),
	'policies.decisionLogs.get': cloudsmithSchemaEntry(
		'policies.decisionLogs.get',
	),
	'policies.decisionLogs.list': cloudsmithSchemaEntry(
		'policies.decisionLogs.list',
	),
	'policies.delete': cloudsmithSchemaEntry('policies.delete'),
	'policies.get': cloudsmithSchemaEntry('policies.get'),
	'policies.list': cloudsmithSchemaEntry('policies.list'),
	'policies.replace': cloudsmithSchemaEntry('policies.replace'),
	'policies.simulate': cloudsmithSchemaEntry('policies.simulate'),
	'policies.update': cloudsmithSchemaEntry('policies.update'),
	'policies.validate': cloudsmithSchemaEntry('policies.validate'),
	'quota.get': cloudsmithSchemaEntry('quota.get'),
	'quota.getHistory': cloudsmithSchemaEntry('quota.getHistory'),
	'quota.getOpenSource': cloudsmithSchemaEntry('quota.getOpenSource'),
	'quota.getOpenSourceHistory': cloudsmithSchemaEntry(
		'quota.getOpenSourceHistory',
	),
	'rateLimits.get': cloudsmithSchemaEntry('rateLimits.get'),
	'recycleBin.action': cloudsmithSchemaEntry('recycleBin.action'),
	'recycleBin.list': cloudsmithSchemaEntry('recycleBin.list'),
	'repos.connected.create': cloudsmithSchemaEntry('repos.connected.create'),
	'repos.connected.delete': cloudsmithSchemaEntry('repos.connected.delete'),
	'repos.connected.get': cloudsmithSchemaEntry('repos.connected.get'),
	'repos.connected.list': cloudsmithSchemaEntry('repos.connected.list'),
	'repos.connected.replace': cloudsmithSchemaEntry('repos.connected.replace'),
	'repos.connected.update': cloudsmithSchemaEntry('repos.connected.update'),
	'repos.create': cloudsmithSchemaEntry('repos.create'),
	'repos.delete': cloudsmithSchemaEntry('repos.delete'),
	'repos.ecdsaKey.get': cloudsmithSchemaEntry('repos.ecdsaKey.get'),
	'repos.ecdsaKey.regenerate': cloudsmithSchemaEntry(
		'repos.ecdsaKey.regenerate',
	),
	'repos.ecdsaKey.set': cloudsmithSchemaEntry('repos.ecdsaKey.set'),
	'repos.ed25519Key.get': cloudsmithSchemaEntry('repos.ed25519Key.get'),
	'repos.ed25519Key.regenerate': cloudsmithSchemaEntry(
		'repos.ed25519Key.regenerate',
	),
	'repos.ed25519Key.set': cloudsmithSchemaEntry('repos.ed25519Key.set'),
	'repos.geoip.disable': cloudsmithSchemaEntry('repos.geoip.disable'),
	'repos.geoip.enable': cloudsmithSchemaEntry('repos.geoip.enable'),
	'repos.geoip.get': cloudsmithSchemaEntry('repos.geoip.get'),
	'repos.geoip.getStatus': cloudsmithSchemaEntry('repos.geoip.getStatus'),
	'repos.geoip.replace': cloudsmithSchemaEntry('repos.geoip.replace'),
	'repos.geoip.test': cloudsmithSchemaEntry('repos.geoip.test'),
	'repos.geoip.update': cloudsmithSchemaEntry('repos.geoip.update'),
	'repos.get': cloudsmithSchemaEntry('repos.get'),
	'repos.gpgKey.get': cloudsmithSchemaEntry('repos.gpgKey.get'),
	'repos.gpgKey.regenerate': cloudsmithSchemaEntry('repos.gpgKey.regenerate'),
	'repos.gpgKey.set': cloudsmithSchemaEntry('repos.gpgKey.set'),
	'repos.list': cloudsmithSchemaEntry('repos.list'),
	'repos.listForWorkspace': cloudsmithSchemaEntry('repos.listForWorkspace'),
	'repos.privileges.list': cloudsmithSchemaEntry('repos.privileges.list'),
	'repos.privileges.replace': cloudsmithSchemaEntry('repos.privileges.replace'),
	'repos.privileges.update': cloudsmithSchemaEntry('repos.privileges.update'),
	'repos.retention.get': cloudsmithSchemaEntry('repos.retention.get'),
	'repos.retention.update': cloudsmithSchemaEntry('repos.retention.update'),
	'repos.rsaKey.get': cloudsmithSchemaEntry('repos.rsaKey.get'),
	'repos.rsaKey.regenerate': cloudsmithSchemaEntry('repos.rsaKey.regenerate'),
	'repos.rsaKey.set': cloudsmithSchemaEntry('repos.rsaKey.set'),
	'repos.transferRegion': cloudsmithSchemaEntry('repos.transferRegion'),
	'repos.update': cloudsmithSchemaEntry('repos.update'),
	'repos.x509EcdsaCertificate.get': cloudsmithSchemaEntry(
		'repos.x509EcdsaCertificate.get',
	),
	'repos.x509RsaCertificate.get': cloudsmithSchemaEntry(
		'repos.x509RsaCertificate.get',
	),
	'status.check': cloudsmithSchemaEntry('status.check'),
	'storageRegions.get': cloudsmithSchemaEntry('storageRegions.get'),
	'storageRegions.list': cloudsmithSchemaEntry('storageRegions.list'),
	'upstreams.alpine.create': cloudsmithSchemaEntry('upstreams.alpine.create'),
	'upstreams.alpine.delete': cloudsmithSchemaEntry('upstreams.alpine.delete'),
	'upstreams.alpine.get': cloudsmithSchemaEntry('upstreams.alpine.get'),
	'upstreams.alpine.list': cloudsmithSchemaEntry('upstreams.alpine.list'),
	'upstreams.alpine.replace': cloudsmithSchemaEntry('upstreams.alpine.replace'),
	'upstreams.alpine.update': cloudsmithSchemaEntry('upstreams.alpine.update'),
	'upstreams.cargo.create': cloudsmithSchemaEntry('upstreams.cargo.create'),
	'upstreams.cargo.delete': cloudsmithSchemaEntry('upstreams.cargo.delete'),
	'upstreams.cargo.get': cloudsmithSchemaEntry('upstreams.cargo.get'),
	'upstreams.cargo.list': cloudsmithSchemaEntry('upstreams.cargo.list'),
	'upstreams.cargo.replace': cloudsmithSchemaEntry('upstreams.cargo.replace'),
	'upstreams.cargo.update': cloudsmithSchemaEntry('upstreams.cargo.update'),
	'upstreams.composer.create': cloudsmithSchemaEntry(
		'upstreams.composer.create',
	),
	'upstreams.composer.delete': cloudsmithSchemaEntry(
		'upstreams.composer.delete',
	),
	'upstreams.composer.get': cloudsmithSchemaEntry('upstreams.composer.get'),
	'upstreams.composer.list': cloudsmithSchemaEntry('upstreams.composer.list'),
	'upstreams.composer.replace': cloudsmithSchemaEntry(
		'upstreams.composer.replace',
	),
	'upstreams.composer.update': cloudsmithSchemaEntry(
		'upstreams.composer.update',
	),
	'upstreams.conda.create': cloudsmithSchemaEntry('upstreams.conda.create'),
	'upstreams.conda.delete': cloudsmithSchemaEntry('upstreams.conda.delete'),
	'upstreams.conda.get': cloudsmithSchemaEntry('upstreams.conda.get'),
	'upstreams.conda.list': cloudsmithSchemaEntry('upstreams.conda.list'),
	'upstreams.conda.replace': cloudsmithSchemaEntry('upstreams.conda.replace'),
	'upstreams.conda.update': cloudsmithSchemaEntry('upstreams.conda.update'),
	'upstreams.cran.create': cloudsmithSchemaEntry('upstreams.cran.create'),
	'upstreams.cran.delete': cloudsmithSchemaEntry('upstreams.cran.delete'),
	'upstreams.cran.get': cloudsmithSchemaEntry('upstreams.cran.get'),
	'upstreams.cran.list': cloudsmithSchemaEntry('upstreams.cran.list'),
	'upstreams.cran.replace': cloudsmithSchemaEntry('upstreams.cran.replace'),
	'upstreams.cran.update': cloudsmithSchemaEntry('upstreams.cran.update'),
	'upstreams.dart.create': cloudsmithSchemaEntry('upstreams.dart.create'),
	'upstreams.dart.delete': cloudsmithSchemaEntry('upstreams.dart.delete'),
	'upstreams.dart.get': cloudsmithSchemaEntry('upstreams.dart.get'),
	'upstreams.dart.list': cloudsmithSchemaEntry('upstreams.dart.list'),
	'upstreams.dart.replace': cloudsmithSchemaEntry('upstreams.dart.replace'),
	'upstreams.dart.update': cloudsmithSchemaEntry('upstreams.dart.update'),
	'upstreams.deb.create': cloudsmithSchemaEntry('upstreams.deb.create'),
	'upstreams.deb.delete': cloudsmithSchemaEntry('upstreams.deb.delete'),
	'upstreams.deb.get': cloudsmithSchemaEntry('upstreams.deb.get'),
	'upstreams.deb.list': cloudsmithSchemaEntry('upstreams.deb.list'),
	'upstreams.deb.replace': cloudsmithSchemaEntry('upstreams.deb.replace'),
	'upstreams.deb.update': cloudsmithSchemaEntry('upstreams.deb.update'),
	'upstreams.docker.create': cloudsmithSchemaEntry('upstreams.docker.create'),
	'upstreams.docker.delete': cloudsmithSchemaEntry('upstreams.docker.delete'),
	'upstreams.docker.get': cloudsmithSchemaEntry('upstreams.docker.get'),
	'upstreams.docker.list': cloudsmithSchemaEntry('upstreams.docker.list'),
	'upstreams.docker.replace': cloudsmithSchemaEntry('upstreams.docker.replace'),
	'upstreams.docker.update': cloudsmithSchemaEntry('upstreams.docker.update'),
	'upstreams.generic.create': cloudsmithSchemaEntry('upstreams.generic.create'),
	'upstreams.generic.delete': cloudsmithSchemaEntry('upstreams.generic.delete'),
	'upstreams.generic.get': cloudsmithSchemaEntry('upstreams.generic.get'),
	'upstreams.generic.list': cloudsmithSchemaEntry('upstreams.generic.list'),
	'upstreams.generic.replace': cloudsmithSchemaEntry(
		'upstreams.generic.replace',
	),
	'upstreams.generic.update': cloudsmithSchemaEntry('upstreams.generic.update'),
	'upstreams.go.create': cloudsmithSchemaEntry('upstreams.go.create'),
	'upstreams.go.delete': cloudsmithSchemaEntry('upstreams.go.delete'),
	'upstreams.go.get': cloudsmithSchemaEntry('upstreams.go.get'),
	'upstreams.go.list': cloudsmithSchemaEntry('upstreams.go.list'),
	'upstreams.go.replace': cloudsmithSchemaEntry('upstreams.go.replace'),
	'upstreams.go.update': cloudsmithSchemaEntry('upstreams.go.update'),
	'upstreams.helm.create': cloudsmithSchemaEntry('upstreams.helm.create'),
	'upstreams.helm.delete': cloudsmithSchemaEntry('upstreams.helm.delete'),
	'upstreams.helm.get': cloudsmithSchemaEntry('upstreams.helm.get'),
	'upstreams.helm.list': cloudsmithSchemaEntry('upstreams.helm.list'),
	'upstreams.helm.replace': cloudsmithSchemaEntry('upstreams.helm.replace'),
	'upstreams.helm.update': cloudsmithSchemaEntry('upstreams.helm.update'),
	'upstreams.hex.create': cloudsmithSchemaEntry('upstreams.hex.create'),
	'upstreams.hex.delete': cloudsmithSchemaEntry('upstreams.hex.delete'),
	'upstreams.hex.get': cloudsmithSchemaEntry('upstreams.hex.get'),
	'upstreams.hex.list': cloudsmithSchemaEntry('upstreams.hex.list'),
	'upstreams.hex.replace': cloudsmithSchemaEntry('upstreams.hex.replace'),
	'upstreams.hex.update': cloudsmithSchemaEntry('upstreams.hex.update'),
	'upstreams.huggingface.create': cloudsmithSchemaEntry(
		'upstreams.huggingface.create',
	),
	'upstreams.huggingface.delete': cloudsmithSchemaEntry(
		'upstreams.huggingface.delete',
	),
	'upstreams.huggingface.get': cloudsmithSchemaEntry(
		'upstreams.huggingface.get',
	),
	'upstreams.huggingface.list': cloudsmithSchemaEntry(
		'upstreams.huggingface.list',
	),
	'upstreams.huggingface.replace': cloudsmithSchemaEntry(
		'upstreams.huggingface.replace',
	),
	'upstreams.huggingface.update': cloudsmithSchemaEntry(
		'upstreams.huggingface.update',
	),
	'upstreams.maven.create': cloudsmithSchemaEntry('upstreams.maven.create'),
	'upstreams.maven.delete': cloudsmithSchemaEntry('upstreams.maven.delete'),
	'upstreams.maven.get': cloudsmithSchemaEntry('upstreams.maven.get'),
	'upstreams.maven.list': cloudsmithSchemaEntry('upstreams.maven.list'),
	'upstreams.maven.replace': cloudsmithSchemaEntry('upstreams.maven.replace'),
	'upstreams.maven.update': cloudsmithSchemaEntry('upstreams.maven.update'),
	'upstreams.nix.create': cloudsmithSchemaEntry('upstreams.nix.create'),
	'upstreams.nix.delete': cloudsmithSchemaEntry('upstreams.nix.delete'),
	'upstreams.nix.get': cloudsmithSchemaEntry('upstreams.nix.get'),
	'upstreams.nix.list': cloudsmithSchemaEntry('upstreams.nix.list'),
	'upstreams.nix.replace': cloudsmithSchemaEntry('upstreams.nix.replace'),
	'upstreams.nix.update': cloudsmithSchemaEntry('upstreams.nix.update'),
	'upstreams.npm.create': cloudsmithSchemaEntry('upstreams.npm.create'),
	'upstreams.npm.delete': cloudsmithSchemaEntry('upstreams.npm.delete'),
	'upstreams.npm.get': cloudsmithSchemaEntry('upstreams.npm.get'),
	'upstreams.npm.list': cloudsmithSchemaEntry('upstreams.npm.list'),
	'upstreams.npm.replace': cloudsmithSchemaEntry('upstreams.npm.replace'),
	'upstreams.npm.update': cloudsmithSchemaEntry('upstreams.npm.update'),
	'upstreams.nuget.create': cloudsmithSchemaEntry('upstreams.nuget.create'),
	'upstreams.nuget.delete': cloudsmithSchemaEntry('upstreams.nuget.delete'),
	'upstreams.nuget.get': cloudsmithSchemaEntry('upstreams.nuget.get'),
	'upstreams.nuget.list': cloudsmithSchemaEntry('upstreams.nuget.list'),
	'upstreams.nuget.replace': cloudsmithSchemaEntry('upstreams.nuget.replace'),
	'upstreams.nuget.update': cloudsmithSchemaEntry('upstreams.nuget.update'),
	'upstreams.python.create': cloudsmithSchemaEntry('upstreams.python.create'),
	'upstreams.python.delete': cloudsmithSchemaEntry('upstreams.python.delete'),
	'upstreams.python.get': cloudsmithSchemaEntry('upstreams.python.get'),
	'upstreams.python.list': cloudsmithSchemaEntry('upstreams.python.list'),
	'upstreams.python.replace': cloudsmithSchemaEntry('upstreams.python.replace'),
	'upstreams.python.update': cloudsmithSchemaEntry('upstreams.python.update'),
	'upstreams.rpm.create': cloudsmithSchemaEntry('upstreams.rpm.create'),
	'upstreams.rpm.delete': cloudsmithSchemaEntry('upstreams.rpm.delete'),
	'upstreams.rpm.get': cloudsmithSchemaEntry('upstreams.rpm.get'),
	'upstreams.rpm.list': cloudsmithSchemaEntry('upstreams.rpm.list'),
	'upstreams.rpm.replace': cloudsmithSchemaEntry('upstreams.rpm.replace'),
	'upstreams.rpm.update': cloudsmithSchemaEntry('upstreams.rpm.update'),
	'upstreams.ruby.create': cloudsmithSchemaEntry('upstreams.ruby.create'),
	'upstreams.ruby.delete': cloudsmithSchemaEntry('upstreams.ruby.delete'),
	'upstreams.ruby.get': cloudsmithSchemaEntry('upstreams.ruby.get'),
	'upstreams.ruby.list': cloudsmithSchemaEntry('upstreams.ruby.list'),
	'upstreams.ruby.replace': cloudsmithSchemaEntry('upstreams.ruby.replace'),
	'upstreams.ruby.update': cloudsmithSchemaEntry('upstreams.ruby.update'),
	'upstreams.skills.create': cloudsmithSchemaEntry('upstreams.skills.create'),
	'upstreams.skills.delete': cloudsmithSchemaEntry('upstreams.skills.delete'),
	'upstreams.skills.get': cloudsmithSchemaEntry('upstreams.skills.get'),
	'upstreams.skills.list': cloudsmithSchemaEntry('upstreams.skills.list'),
	'upstreams.skills.replace': cloudsmithSchemaEntry('upstreams.skills.replace'),
	'upstreams.skills.update': cloudsmithSchemaEntry('upstreams.skills.update'),
	'upstreams.swift.create': cloudsmithSchemaEntry('upstreams.swift.create'),
	'upstreams.swift.delete': cloudsmithSchemaEntry('upstreams.swift.delete'),
	'upstreams.swift.get': cloudsmithSchemaEntry('upstreams.swift.get'),
	'upstreams.swift.list': cloudsmithSchemaEntry('upstreams.swift.list'),
	'upstreams.swift.replace': cloudsmithSchemaEntry('upstreams.swift.replace'),
	'upstreams.swift.update': cloudsmithSchemaEntry('upstreams.swift.update'),
	'user.apiKeys.create': cloudsmithSchemaEntry('user.apiKeys.create'),
	'user.apiKeys.list': cloudsmithSchemaEntry('user.apiKeys.list'),
	'user.apiKeys.refresh': cloudsmithSchemaEntry('user.apiKeys.refresh'),
	'user.get': cloudsmithSchemaEntry('user.get'),
	'users.getProfile': cloudsmithSchemaEntry('users.getProfile'),
	'vulnerablePackages.listForRepo': cloudsmithSchemaEntry(
		'vulnerablePackages.listForRepo',
	),
	'vulnerablePackages.listForWorkspace': cloudsmithSchemaEntry(
		'vulnerablePackages.listForWorkspace',
	),
	'webhooks.create': cloudsmithSchemaEntry('webhooks.create'),
	'webhooks.delete': cloudsmithSchemaEntry('webhooks.delete'),
	'webhooks.get': cloudsmithSchemaEntry('webhooks.get'),
	'webhooks.list': cloudsmithSchemaEntry('webhooks.list'),
	'webhooks.update': cloudsmithSchemaEntry('webhooks.update'),
	'workspaces.listDomains': cloudsmithSchemaEntry('workspaces.listDomains'),
} satisfies RequiredPluginEndpointSchemas<typeof cloudsmithEndpointsNested>;

export const cloudsmithEndpointMeta = {
	'analytics.listPackageLogs': {
		riskLevel: 'read',
		description:
			'Returns package log events, including uploads, copies, deletes, etc.',
	},
	'auditLog.listForRepo': {
		riskLevel: 'read',
		description: 'Lists audit log entries for a specific repository.',
	},
	'auditLog.listForWorkspace': {
		riskLevel: 'read',
		description: 'Lists audit log entries for a specific namespace.',
	},
	'badges.getVersion': {
		riskLevel: 'read',
		description: 'Get latest package version for a package or package group.',
	},
	'broadcasts.createToken': {
		riskLevel: 'destructive',
		description:
			'Creates a short-lived broadcast token from an entitlement token (entitlement_token, expires_in seconds), for private broadcasts. Returns the token and when it expires.',
	},
	'distros.get': {
		riskLevel: 'read',
		description:
			'Returns one distribution Cloudsmith supports (such as ubuntu or el) with its versions, by slug.',
	},
	'distros.list': {
		riskLevel: 'read',
		description: 'Get a list of all supported distributions.',
	},
	'entitlements.create': {
		riskLevel: 'destructive',
		description:
			'Creates an entitlement token in a repository: a name and optional limits (bandwidth, downloads, clients, date range, package and path queries). The token grants download access to the private repository. Returns it with the token.',
	},
	'entitlements.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a specific entitlement in a repository.',
	},
	'entitlements.disable': {
		riskLevel: 'destructive',
		description: 'Disable an entitlement token in a repository.',
	},
	'entitlements.enable': {
		riskLevel: 'destructive',
		description: 'Enable an entitlement token in a repository.',
	},
	'entitlements.get': {
		riskLevel: 'destructive',
		description:
			'Returns one entitlement token of a repository with its limits and usage. The token itself (a download credential) comes back masked unless show_tokens is true.',
	},
	'entitlements.list': {
		riskLevel: 'destructive',
		description:
			"Lists a repository's entitlement tokens (paged with page and page_size, filtered by query and active), with each token's limits and usage. The token itself, which grants download access to the private repository, comes back masked unless show_tokens is true.",
	},
	'entitlements.refresh': {
		riskLevel: 'destructive',
		description:
			'Replaces the token of an entitlement with a new random one: anyone using the old token loses access. Returns the entitlement with the new token.',
	},
	'entitlements.reset': {
		riskLevel: 'destructive',
		description:
			'Resets the usage statistics of an entitlement token (downloads, bandwidth, clients) to zero. The old figures are not kept.',
	},
	'entitlements.sync': {
		riskLevel: 'destructive',
		description:
			'Copies the entitlement tokens of another repository (source) into this one, replacing its own. Returns the tokens.',
	},
	'entitlements.togglePrivateBroadcasts': {
		riskLevel: 'destructive',
		description:
			'Set private broadcast access for an entitlement token in a repository.',
	},
	'entitlements.update': {
		riskLevel: 'destructive',
		description: 'Update a specific entitlement in a repository.',
	},
	'files.abort': {
		riskLevel: 'write',
		description: 'Abort a multipart file upload.',
	},
	'files.complete': {
		riskLevel: 'write',
		description: 'Complete a multipart file upload.',
	},
	'files.create': {
		riskLevel: 'write',
		description:
			'Starts a file upload for a package: give the filename (and its md5 or sha256 checksum). Returns upload_url, upload_fields and an identifier: send the file to upload_url (a POST with the upload_fields as form fields, or a PUT, per upload_querystring and method), then pass the identifier as package_file to packages.upload.<format>. Large files can use multipart upload (method put_parts, files.getInfo, files.complete).',
	},
	'files.getInfo': {
		riskLevel: 'read',
		description: 'Get upload information to perform a multipart file upload.',
	},
	'files.validate': {
		riskLevel: 'read',
		description: 'Validate parameters used for create.',
	},
	'formats.get': {
		riskLevel: 'read',
		description: 'Get a specific supported package format.',
	},
	'formats.list': {
		riskLevel: 'read',
		description: 'Get a list of all supported package formats.',
	},
	'metrics.entitlements.listForRepo': {
		riskLevel: 'read',
		description:
			"Returns download metrics for a repository's entitlement tokens: active and inactive tokens and their bandwidth, filterable by date range (start, finish) and tokens.",
	},
	'metrics.entitlements.listForWorkspace': {
		riskLevel: 'read',
		description:
			"Returns download metrics for the workspace's entitlement tokens: active and inactive tokens and their bandwidth, filterable by date range (start, finish) and tokens.",
	},
	'metrics.packages.list': {
		riskLevel: 'read',
		description:
			"Returns download metrics for a repository's packages: downloads and bandwidth per package, filterable by date range (start, finish) and packages.",
	},
	'namespaces.get': {
		riskLevel: 'read',
		description: 'Get a specific namespace that the user belongs to.',
	},
	'namespaces.list': {
		riskLevel: 'read',
		description: 'Get a list of all namespaces the user belongs to.',
	},
	'oidc.exchangeToken': {
		riskLevel: 'destructive',
		description:
			'Exchanges an OIDC token from a CI provider (oidc_token, such as a GitHub Actions ID token) for a short-lived Cloudsmith API token of a service account (service_slug), when the organization has an OpenID Connect provider that trusts that CI. Returns the token.',
	},
	'orgs.apiKeyRules.create': {
		riskLevel: 'destructive',
		description:
			'Creates an API key rule for the organization: the longest an API key may live (max_age_hours) for the account types it covers (rule_type: Service Accounts or User Accounts). Keys older than that lose access until they are refreshed; with enforce_refresh, Cloudsmith replaces them itself. A rule can lock out keys in use.',
	},
	'orgs.apiKeyRules.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes an API key rule; keys of the account types it covered are no longer limited by its maximum age.',
	},
	'orgs.apiKeyRules.get': {
		riskLevel: 'read',
		description:
			'Returns one API key rule of the organization by its slug_perm: the account types it covers (rule_type), the maximum key age (max_age_hours), whether violating keys are refreshed automatically (enforce_refresh), whether it is enabled and when it last ran.',
	},
	'orgs.apiKeyRules.list': {
		riskLevel: 'read',
		description:
			"Lists the organization's API key rules: the account types each covers, the maximum key age, whether keys are refreshed automatically, whether it is enabled and when it last ran.",
	},
	'orgs.apiKeyRules.replace': {
		riskLevel: 'destructive',
		description:
			'Replaces an API key rule (PUT): every field is sent again, and fields left out go back to their defaults. A stricter rule can lock out keys that are in use. orgs.apiKeyRules.update changes only the fields given.',
	},
	'orgs.apiKeyRules.update': {
		riskLevel: 'destructive',
		description:
			'Changes the given fields of an API key rule: the account types it covers, the maximum key age, enforce_refresh or whether it is enabled. A stricter rule can lock out keys that are in use.',
	},
	'orgs.customDomains.list': {
		riskLevel: 'read',
		description: 'Get the details for all custom domains.',
	},
	'orgs.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the organization with every repository and package in it.',
	},
	'orgs.denyPolicies.create': {
		riskLevel: 'destructive',
		description:
			"Creates a package deny policy: downloads of every package matching package_query_string (Cloudsmith's package search syntax, such as format:npm AND name:left-pad) are blocked for everyone while the policy is enabled. Returns the policy.",
	},
	'orgs.denyPolicies.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a package deny policy: downloads it blocked are allowed again.',
	},
	'orgs.denyPolicies.get': {
		riskLevel: 'read',
		description:
			'Returns one package deny policy by its slug_perm: name, package query (the packages whose downloads it blocks), whether it is enabled and the status of its last run.',
	},
	'orgs.denyPolicies.list': {
		riskLevel: 'read',
		description:
			"Lists the organization's package deny policies, each with its package query, whether it is enabled and the status of its last run.",
	},
	'orgs.denyPolicies.replace': {
		riskLevel: 'destructive',
		description:
			'Replaces a package deny policy (PUT): every field is sent again, and fields left out go back to their defaults. A broader query blocks more downloads. orgs.denyPolicies.update changes only the fields given.',
	},
	'orgs.denyPolicies.update': {
		riskLevel: 'destructive',
		description:
			'Changes the given fields of a package deny policy: name, description, package query or whether it is enabled. A broader query blocks more downloads.',
	},
	'orgs.get': {
		riskLevel: 'read',
		description: 'Get the details for the specific organization.',
	},
	'orgs.invites.create': {
		riskLevel: 'destructive',
		description:
			'Invites a person to the organization by email (or user slug) with a role and teams; Cloudsmith emails them the invite.',
	},
	'orgs.invites.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a specific organization invite.',
	},
	'orgs.invites.extend': {
		riskLevel: 'destructive',
		description: 'Extends the expiry of an organization invite.',
	},
	'orgs.invites.list': {
		riskLevel: 'read',
		description: 'Get a list of all invites for an organization.',
	},
	'orgs.invites.resend': {
		riskLevel: 'destructive',
		description: 'Sends an organization invite email again.',
	},
	'orgs.invites.update': {
		riskLevel: 'destructive',
		description: 'Update a specific organization invite.',
	},
	'orgs.licensePolicies.create': {
		riskLevel: 'destructive',
		description:
			'Creates a package license policy: packages matching package_query_string whose license is one of spdx_identifiers (or unknown, unless allow_unknown_licenses) violate it, and with on_violation_quarantine they are quarantined (downloads blocked). Returns the policy.',
	},
	'orgs.licensePolicies.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a package license policy; packages it flagged are no longer checked against it.',
	},
	'orgs.licensePolicies.get': {
		riskLevel: 'read',
		description:
			'Returns one package license policy by its slug_perm: the SPDX licenses it flags, its package query, whether unknown licenses are allowed and whether violations are quarantined.',
	},
	'orgs.licensePolicies.list': {
		riskLevel: 'read',
		description:
			"Lists the organization's package license policies, each with its SPDX license list, package query and whether violations are quarantined.",
	},
	'orgs.licensePolicies.replace': {
		riskLevel: 'destructive',
		description:
			'Replaces a package license policy (PUT): every field is sent again, and fields left out go back to their defaults. orgs.licensePolicies.update changes only the fields given.',
	},
	'orgs.licensePolicies.update': {
		riskLevel: 'destructive',
		description:
			'Changes the given fields of a package license policy: the SPDX licenses it flags, its package query, whether unknown licenses are allowed or whether violations are quarantined.',
	},
	'orgs.licensePolicyEvaluations.create': {
		riskLevel: 'destructive',
		description:
			'Starts an evaluation of a license policy against the packages it covers now, rather than at the next upload. A policy with on_violation_quarantine quarantines the violating packages it finds. Returns the evaluation with its status.',
	},
	'orgs.licensePolicyEvaluations.get': {
		riskLevel: 'read',
		description:
			'Returns one evaluation of a license policy: its status, how many packages it checked (evaluation_count) and how many violated the policy (violation_count).',
	},
	'orgs.licensePolicyEvaluations.list': {
		riskLevel: 'read',
		description:
			'Lists the evaluations of a license policy, each with its status (Pending, In Progress, Complete, Cancelled or Errored), how many packages it checked and how many violated the policy.',
	},
	'orgs.licensePolicyViolations.list': {
		riskLevel: 'read',
		description:
			'List all current license policy violations for this Organization.',
	},
	'orgs.list': {
		riskLevel: 'read',
		description: 'Get a list of all the organizations you are associated with.',
	},
	'orgs.members.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes a member from the organization (they lose access to its repositories). orgs.members.remove does the same on the /remove/ route.',
	},
	'orgs.members.get': {
		riskLevel: 'read',
		description: 'Get the details for a specific organization member.',
	},
	'orgs.members.list': {
		riskLevel: 'read',
		description: 'Get the details for all organization members.',
	},
	'orgs.members.refresh': {
		riskLevel: 'destructive',
		description:
			"Replaces a member's API key with a new one: the old key stops working.",
	},
	'orgs.members.remove': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes a member from the organization (they lose access to its repositories). orgs.members.delete does the same on the member route.',
	},
	'orgs.members.update': {
		riskLevel: 'destructive',
		description:
			"Updates a member of the organization. The route takes no documented fields; orgs.members.updateRole and orgs.members.updateVisibility change a member's role and visibility.",
	},
	'orgs.members.updateRole': {
		riskLevel: 'destructive',
		description: "Update a member's role in the organization.",
	},
	'orgs.members.updateVisibility': {
		riskLevel: 'destructive',
		description: "Update a member's visibility in the organization.",
	},
	'orgs.oidcDynamicMappings.get': {
		riskLevel: 'read',
		description:
			'Retrieve a specific OpenID Connect dynamic mapping for the provider setting.',
	},
	'orgs.oidcDynamicMappings.list': {
		riskLevel: 'read',
		description:
			'Retrieve the list of OpenID Connect dynamic mappings for the provider setting.',
	},
	'orgs.oidcProviders.create': {
		riskLevel: 'destructive',
		description: 'Create the OpenID Connect provider settings for the org.',
	},
	'orgs.oidcProviders.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a specific OpenID Connect provider setting for the org.',
	},
	'orgs.oidcProviders.get': {
		riskLevel: 'read',
		description:
			'Retrieve a specific OpenID Connect provider setting for the org.',
	},
	'orgs.oidcProviders.list': {
		riskLevel: 'read',
		description:
			'Retrieve the list of OpenID Connect provider settings for the org.',
	},
	'orgs.oidcProviders.replace': {
		riskLevel: 'destructive',
		description:
			'Replaces an OpenID Connect provider setting (PUT): name, provider URL, required claims and either the service accounts or the dynamic mappings are sent again, and fields left out go back to their defaults. orgs.oidcProviders.update changes only the fields given.',
	},
	'orgs.oidcProviders.update': {
		riskLevel: 'destructive',
		description:
			'Changes the given fields of an OpenID Connect provider setting: provider URL, the claims a token must carry, the service accounts it signs in as, the dynamic mappings or whether it is enabled.',
	},
	'orgs.samlAuthentication.get': {
		riskLevel: 'read',
		description:
			'Retrieve the SAML Authentication settings for this Organization.',
	},
	'orgs.samlAuthentication.update': {
		riskLevel: 'destructive',
		description:
			'Update the SAML Authentication settings for this Organization.',
	},
	'orgs.samlGroupSync.create': {
		riskLevel: 'destructive',
		description: 'Create a new SAML Group Sync mapping within an organization.',
	},
	'orgs.samlGroupSync.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a SAML Group Sync mapping from an organization.',
	},
	'orgs.samlGroupSync.disable': {
		riskLevel: 'destructive',
		description: 'Disable SAML Group Sync for this organization.',
	},
	'orgs.samlGroupSync.enable': {
		riskLevel: 'destructive',
		description: 'Enable SAML Group Sync for this organization.',
	},
	'orgs.samlGroupSync.getStatus': {
		riskLevel: 'read',
		description: 'Retrieve the SAML Group Sync status for this organization.',
	},
	'orgs.samlGroupSync.list': {
		riskLevel: 'read',
		description:
			'Get the details of all SAML Group Sync mapping within an organization.',
	},
	'orgs.services.create': {
		riskLevel: 'destructive',
		description:
			'Creates a service account (a bot user) in the organization with a name, description, role and teams. Returns it with its API key.',
	},
	'orgs.services.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a service account (a bot user) from the organization; its API key stops working.',
	},
	'orgs.services.get': {
		riskLevel: 'read',
		description:
			'Returns one service account (a bot user) of the organization with its role, teams and API key masked to its last characters. orgs.services.refresh answers with a new key in full.',
	},
	'orgs.services.list': {
		riskLevel: 'read',
		description:
			"Lists the organization's service accounts (bot users, paged with page and page_size), each with its role, teams and API key masked to its last characters.",
	},
	'orgs.services.refresh': {
		riskLevel: 'destructive',
		description:
			"Replaces a service account's API key with a new one: the old key stops working. Returns the service with the new key.",
	},
	'orgs.services.update': {
		riskLevel: 'destructive',
		description:
			'Changes the given fields of a service account (a bot user): name, description, role or teams. A new role or team changes what its API key can reach.',
	},
	'orgs.teamMembers.add': {
		riskLevel: 'destructive',
		description:
			'Adds users to a team (a list of members with their role in the team). They get the access the team has.',
	},
	'orgs.teamMembers.list': {
		riskLevel: 'read',
		description: 'List all members for the team.',
	},
	'orgs.teamMembers.replace': {
		riskLevel: 'destructive',
		description:
			'Replaces the members of a team with the given list: users left out lose the access the team gives.',
	},
	'orgs.teams.create': {
		riskLevel: 'write',
		description: 'Create a team for this organization.',
	},
	'orgs.teams.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a specific team in a organization.',
	},
	'orgs.teams.get': {
		riskLevel: 'read',
		description: 'Get the details of a specific team within an organization.',
	},
	'orgs.teams.list': {
		riskLevel: 'read',
		description: 'Get the details of all teams within an organization.',
	},
	'orgs.teams.update': {
		riskLevel: 'destructive',
		description: 'Update a specific team in a organization.',
	},
	'orgs.usageLimits.get': {
		riskLevel: 'read',
		description:
			"Returns the organization's overage settings: whether open-source usage may go over the plan, and the storage and bandwidth overage limits.",
	},
	'orgs.usageLimits.update': {
		riskLevel: 'destructive',
		description:
			"Changes the organization's overage settings: allow_open_source_overage and the storage and bandwidth overage limits. Raising a limit lets usage, and the bill, go past the plan.",
	},
	'orgs.vulnerabilityPolicies.create': {
		riskLevel: 'destructive',
		description:
			'Creates a package vulnerability policy: packages matching package_query_string with a vulnerability at min_severity or above (or of unknown severity, unless allow_unknown_severity) violate it, and with on_violation_quarantine they are quarantined (downloads blocked). Returns the policy.',
	},
	'orgs.vulnerabilityPolicies.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a package vulnerability policy; packages it flagged are no longer checked against it.',
	},
	'orgs.vulnerabilityPolicies.get': {
		riskLevel: 'read',
		description:
			'Returns one package vulnerability policy by its slug_perm: the minimum severity it flags, its package query, whether unknown severities are allowed and whether violations are quarantined.',
	},
	'orgs.vulnerabilityPolicies.list': {
		riskLevel: 'read',
		description:
			"Lists the organization's package vulnerability policies, each with its minimum severity, package query and whether violations are quarantined.",
	},
	'orgs.vulnerabilityPolicies.replace': {
		riskLevel: 'destructive',
		description:
			'Replaces a package vulnerability policy (PUT): every field is sent again, and fields left out go back to their defaults. orgs.vulnerabilityPolicies.update changes only the fields given.',
	},
	'orgs.vulnerabilityPolicies.update': {
		riskLevel: 'destructive',
		description:
			'Changes the given fields of a package vulnerability policy: the minimum severity, its package query, whether unknown severities are allowed or whether violations are quarantined.',
	},
	'orgs.vulnerabilityPolicyEvaluations.create': {
		riskLevel: 'destructive',
		description:
			'Starts an evaluation of a vulnerability policy against the packages it covers now, rather than at the next scan. A policy with on_violation_quarantine quarantines the violating packages it finds. Returns the evaluation with its status.',
	},
	'orgs.vulnerabilityPolicyEvaluations.get': {
		riskLevel: 'read',
		description:
			'Returns one evaluation of a vulnerability policy: its status, how many packages it checked (evaluation_count) and how many violated the policy (violation_count).',
	},
	'orgs.vulnerabilityPolicyEvaluations.list': {
		riskLevel: 'read',
		description:
			'Lists the evaluations of a vulnerability policy, each with its status (Pending, In Progress, Complete, Cancelled or Errored), how many packages it checked and how many violated the policy.',
	},
	'orgs.vulnerabilityPolicyViolations.list': {
		riskLevel: 'read',
		description:
			'List all current vulnerability policy violations for this Organization.',
	},
	'packageMetadata.create': {
		riskLevel: 'write',
		description:
			'Attaches a metadata entry to a package: content_type names the JSON schema the content must follow (metadata.validate checks it first), and content holds the data. Returns the entry.',
	},
	'packageMetadata.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a specific metadata entry from a package.',
	},
	'packageMetadata.get': {
		riskLevel: 'read',
		description: 'Retrieve a specific metadata entry for a package.',
	},
	'packageMetadata.list': {
		riskLevel: 'read',
		description: 'List all metadata entries for a package.',
	},
	'packageMetadata.update': {
		riskLevel: 'write',
		description: 'Edit a specific metadata entry for a package.',
	},
	'packageMetadata.validate': {
		riskLevel: 'read',
		description:
			'Validate a metadata payload against the JSON schema for its ``content_type`` without persisting it. Returns 200 on success and 422 on validation failure, with the same field-level error shape as the create endpoint.',
	},
	'packages.bulkAction': {
		riskLevel: 'destructive',
		description:
			'Runs one action on many packages at once: Delete, Resync, Quarantine, Unquarantine, Move, Copy or Rescan, for the package identifiers given, within one repository or across every repository the key can reach. Move and Copy take target_repository. Returns the packages actioned and those that failed.',
	},
	'packages.copy': {
		riskLevel: 'destructive',
		description:
			'Copies a package to another repository (destination) in the same workspace; the original stays. Returns the copy.',
	},
	'packages.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a package from a repository. It goes to the recycle bin first, where recycleBin.action can restore it or delete it for good.',
	},
	'packages.get': {
		riskLevel: 'read',
		description: 'Get a specific package in a repository.',
	},
	'packages.getStatus': {
		riskLevel: 'read',
		description: 'Get the synchronization status for a package.',
	},
	'packages.getVulnerabilityCounts': {
		riskLevel: 'read',
		description:
			"OSV advisory counts for a specific package. Every count is null when the package has no vulnerability summary: its format can't be scanned, or it hasn't been scanned yet.",
	},
	'packages.groups.list': {
		riskLevel: 'read',
		description: 'Return a list of Package Groups in a repository.',
	},
	'packages.list': {
		riskLevel: 'read',
		description: 'Get a list of all packages associated with repository.',
	},
	'packages.listDependencies': {
		riskLevel: 'read',
		description:
			'Get the list of dependencies for a package. Transitive dependencies are included where supported.',
	},
	'packages.listVulnerabilities': {
		riskLevel: 'read',
		description: 'OSV advisory data for a specific package.',
	},
	'packages.move': {
		riskLevel: 'destructive',
		description:
			'Moves a package to another repository (destination) in the same workspace: it leaves this one. Returns the package in its new repository.',
	},
	'packages.quarantine': {
		riskLevel: 'destructive',
		description:
			'Quarantines a package (nobody can download it) or, with release true, releases it from quarantine. Returns the package.',
	},
	'packages.resync': {
		riskLevel: 'write',
		description: 'Schedule a package for resynchronisation.',
	},
	'packages.tag': {
		riskLevel: 'write',
		description: 'Add/Replace/Remove tags for a package.',
	},
	'packages.updateLicense': {
		riskLevel: 'write',
		description: 'Update the license for a package.',
	},
	'packages.upload.alpine': {
		riskLevel: 'write',
		description:
			"Creates a Alpine package in a repository from a file uploaded first: files.create returns an upload URL and an identifier, the file is PUT or POSTed there, and that identifier is this call's package_file. Optional tags and release notes; republish replaces a package with the same version. Cloudsmith then processes (synchronises) the package: packages.getStatus shows progress. Returns the package.",
	},
	'packages.upload.cargo': {
		riskLevel: 'write',
		description:
			"Creates a Cargo package in a repository from a file uploaded first: files.create returns an upload URL and an identifier, the file is PUT or POSTed there, and that identifier is this call's package_file. Optional tags and release notes; republish replaces a package with the same version. Cloudsmith then processes (synchronises) the package: packages.getStatus shows progress. Returns the package.",
	},
	'packages.upload.cocoapods': {
		riskLevel: 'write',
		description:
			"Creates a CocoaPods package in a repository from a file uploaded first: files.create returns an upload URL and an identifier, the file is PUT or POSTed there, and that identifier is this call's package_file. Optional tags and release notes; republish replaces a package with the same version. Cloudsmith then processes (synchronises) the package: packages.getStatus shows progress. Returns the package.",
	},
	'packages.upload.composer': {
		riskLevel: 'write',
		description:
			"Creates a Composer package in a repository from a file uploaded first: files.create returns an upload URL and an identifier, the file is PUT or POSTed there, and that identifier is this call's package_file. Optional tags and release notes; republish replaces a package with the same version. Cloudsmith then processes (synchronises) the package: packages.getStatus shows progress. Returns the package.",
	},
	'packages.upload.conan': {
		riskLevel: 'write',
		description:
			"Creates a Conan package in a repository from a file uploaded first: files.create returns an upload URL and an identifier, the file is PUT or POSTed there, and that identifier is this call's package_file. Optional tags and release notes; republish replaces a package with the same version. Cloudsmith then processes (synchronises) the package: packages.getStatus shows progress. Returns the package.",
	},
	'packages.upload.conda': {
		riskLevel: 'write',
		description:
			"Creates a Conda package in a repository from a file uploaded first: files.create returns an upload URL and an identifier, the file is PUT or POSTed there, and that identifier is this call's package_file. Optional tags and release notes; republish replaces a package with the same version. Cloudsmith then processes (synchronises) the package: packages.getStatus shows progress. Returns the package.",
	},
	'packages.upload.cran': {
		riskLevel: 'write',
		description:
			"Creates a CRAN package in a repository from a file uploaded first: files.create returns an upload URL and an identifier, the file is PUT or POSTed there, and that identifier is this call's package_file. Optional tags and release notes; republish replaces a package with the same version. Cloudsmith then processes (synchronises) the package: packages.getStatus shows progress. Returns the package.",
	},
	'packages.upload.dart': {
		riskLevel: 'write',
		description:
			"Creates a Dart package in a repository from a file uploaded first: files.create returns an upload URL and an identifier, the file is PUT or POSTed there, and that identifier is this call's package_file. Optional tags and release notes; republish replaces a package with the same version. Cloudsmith then processes (synchronises) the package: packages.getStatus shows progress. Returns the package.",
	},
	'packages.upload.deb': {
		riskLevel: 'write',
		description:
			"Creates a Debian package in a repository from a file uploaded first: files.create returns an upload URL and an identifier, the file is PUT or POSTed there, and that identifier is this call's package_file. Optional tags and release notes; republish replaces a package with the same version. Cloudsmith then processes (synchronises) the package: packages.getStatus shows progress. Returns the package.",
	},
	'packages.upload.docker': {
		riskLevel: 'write',
		description:
			"Creates a Docker package in a repository from a file uploaded first: files.create returns an upload URL and an identifier, the file is PUT or POSTed there, and that identifier is this call's package_file. Optional tags and release notes; republish replaces a package with the same version. Cloudsmith then processes (synchronises) the package: packages.getStatus shows progress. Returns the package.",
	},
	'packages.upload.generic': {
		riskLevel: 'write',
		description:
			"Creates a Generic package in a repository from a file uploaded first: files.create returns an upload URL and an identifier, the file is PUT or POSTed there, and that identifier is this call's package_file. Optional tags and release notes; republish replaces a package with the same version. Cloudsmith then processes (synchronises) the package: packages.getStatus shows progress. Returns the package.",
	},
	'packages.upload.go': {
		riskLevel: 'write',
		description:
			"Creates a Go package in a repository from a file uploaded first: files.create returns an upload URL and an identifier, the file is PUT or POSTed there, and that identifier is this call's package_file. Optional tags and release notes; republish replaces a package with the same version. Cloudsmith then processes (synchronises) the package: packages.getStatus shows progress. Returns the package.",
	},
	'packages.upload.helm': {
		riskLevel: 'write',
		description:
			"Creates a Helm package in a repository from a file uploaded first: files.create returns an upload URL and an identifier, the file is PUT or POSTed there, and that identifier is this call's package_file. Optional tags and release notes; republish replaces a package with the same version. Cloudsmith then processes (synchronises) the package: packages.getStatus shows progress. Returns the package.",
	},
	'packages.upload.hex': {
		riskLevel: 'write',
		description:
			"Creates a Hex package in a repository from a file uploaded first: files.create returns an upload URL and an identifier, the file is PUT or POSTed there, and that identifier is this call's package_file. Optional tags and release notes; republish replaces a package with the same version. Cloudsmith then processes (synchronises) the package: packages.getStatus shows progress. Returns the package.",
	},
	'packages.upload.huggingface': {
		riskLevel: 'write',
		description:
			"Creates a Hugging Face package in a repository from a file uploaded first: files.create returns an upload URL and an identifier, the file is PUT or POSTed there, and that identifier is this call's package_file. Optional tags and release notes; republish replaces a package with the same version. Cloudsmith then processes (synchronises) the package: packages.getStatus shows progress. Returns the package.",
	},
	'packages.upload.luarocks': {
		riskLevel: 'write',
		description:
			"Creates a LuaRocks package in a repository from a file uploaded first: files.create returns an upload URL and an identifier, the file is PUT or POSTed there, and that identifier is this call's package_file. Optional tags and release notes; republish replaces a package with the same version. Cloudsmith then processes (synchronises) the package: packages.getStatus shows progress. Returns the package.",
	},
	'packages.upload.maven': {
		riskLevel: 'write',
		description:
			"Creates a Maven package in a repository from a file uploaded first: files.create returns an upload URL and an identifier, the file is PUT or POSTed there, and that identifier is this call's package_file. Optional tags and release notes; republish replaces a package with the same version. Cloudsmith then processes (synchronises) the package: packages.getStatus shows progress. Returns the package.",
	},
	'packages.upload.mcp': {
		riskLevel: 'write',
		description:
			"Creates a MCP package in a repository from a file uploaded first: files.create returns an upload URL and an identifier, the file is PUT or POSTed there, and that identifier is this call's package_file. Optional tags and release notes; republish replaces a package with the same version. Cloudsmith then processes (synchronises) the package: packages.getStatus shows progress. Returns the package.",
	},
	'packages.upload.nix': {
		riskLevel: 'write',
		description:
			"Creates a Nix package in a repository from a file uploaded first: files.create returns an upload URL and an identifier, the file is PUT or POSTed there, and that identifier is this call's package_file. Optional tags and release notes; republish replaces a package with the same version. Cloudsmith then processes (synchronises) the package: packages.getStatus shows progress. Returns the package.",
	},
	'packages.upload.npm': {
		riskLevel: 'write',
		description:
			"Creates a npm package in a repository from a file uploaded first: files.create returns an upload URL and an identifier, the file is PUT or POSTed there, and that identifier is this call's package_file. Optional tags and release notes; republish replaces a package with the same version. Cloudsmith then processes (synchronises) the package: packages.getStatus shows progress. Returns the package.",
	},
	'packages.upload.nuget': {
		riskLevel: 'write',
		description:
			"Creates a NuGet package in a repository from a file uploaded first: files.create returns an upload URL and an identifier, the file is PUT or POSTed there, and that identifier is this call's package_file. Optional tags and release notes; republish replaces a package with the same version. Cloudsmith then processes (synchronises) the package: packages.getStatus shows progress. Returns the package.",
	},
	'packages.upload.p2': {
		riskLevel: 'write',
		description:
			"Creates a P2 package in a repository from a file uploaded first: files.create returns an upload URL and an identifier, the file is PUT or POSTed there, and that identifier is this call's package_file. Optional tags and release notes; republish replaces a package with the same version. Cloudsmith then processes (synchronises) the package: packages.getStatus shows progress. Returns the package.",
	},
	'packages.upload.python': {
		riskLevel: 'write',
		description:
			"Creates a Python package in a repository from a file uploaded first: files.create returns an upload URL and an identifier, the file is PUT or POSTed there, and that identifier is this call's package_file. Optional tags and release notes; republish replaces a package with the same version. Cloudsmith then processes (synchronises) the package: packages.getStatus shows progress. Returns the package.",
	},
	'packages.upload.raw': {
		riskLevel: 'write',
		description:
			"Creates a Raw package in a repository from a file uploaded first: files.create returns an upload URL and an identifier, the file is PUT or POSTed there, and that identifier is this call's package_file. Optional tags and release notes; republish replaces a package with the same version. Cloudsmith then processes (synchronises) the package: packages.getStatus shows progress. Returns the package.",
	},
	'packages.upload.rpm': {
		riskLevel: 'write',
		description:
			"Creates a RPM package in a repository from a file uploaded first: files.create returns an upload URL and an identifier, the file is PUT or POSTed there, and that identifier is this call's package_file. Optional tags and release notes; republish replaces a package with the same version. Cloudsmith then processes (synchronises) the package: packages.getStatus shows progress. Returns the package.",
	},
	'packages.upload.ruby': {
		riskLevel: 'write',
		description:
			"Creates a Ruby package in a repository from a file uploaded first: files.create returns an upload URL and an identifier, the file is PUT or POSTed there, and that identifier is this call's package_file. Optional tags and release notes; republish replaces a package with the same version. Cloudsmith then processes (synchronises) the package: packages.getStatus shows progress. Returns the package.",
	},
	'packages.upload.skills': {
		riskLevel: 'write',
		description:
			"Creates a AI Skills package in a repository from a file uploaded first: files.create returns an upload URL and an identifier, the file is PUT or POSTed there, and that identifier is this call's package_file. Optional tags and release notes; republish replaces a package with the same version. Cloudsmith then processes (synchronises) the package: packages.getStatus shows progress. Returns the package.",
	},
	'packages.upload.swift': {
		riskLevel: 'write',
		description:
			"Creates a Swift package in a repository from a file uploaded first: files.create returns an upload URL and an identifier, the file is PUT or POSTed there, and that identifier is this call's package_file. Optional tags and release notes; republish replaces a package with the same version. Cloudsmith then processes (synchronises) the package: packages.getStatus shows progress. Returns the package.",
	},
	'packages.upload.terraform': {
		riskLevel: 'write',
		description:
			"Creates a Terraform package in a repository from a file uploaded first: files.create returns an upload URL and an identifier, the file is PUT or POSTed there, and that identifier is this call's package_file. Optional tags and release notes; republish replaces a package with the same version. Cloudsmith then processes (synchronises) the package: packages.getStatus shows progress. Returns the package.",
	},
	'packages.upload.vagrant': {
		riskLevel: 'write',
		description:
			"Creates a Vagrant package in a repository from a file uploaded first: files.create returns an upload URL and an identifier, the file is PUT or POSTed there, and that identifier is this call's package_file. Optional tags and release notes; republish replaces a package with the same version. Cloudsmith then processes (synchronises) the package: packages.getStatus shows progress. Returns the package.",
	},
	'packages.validateUpload.alpine': {
		riskLevel: 'read',
		description:
			'Checks the parameters for creating a Alpine package (packages.upload.alpine) without creating it. Answers 204 when they are valid and 400 or 422 with the reasons otherwise.',
	},
	'packages.validateUpload.cargo': {
		riskLevel: 'read',
		description:
			'Checks the parameters for creating a Cargo package (packages.upload.cargo) without creating it. Answers 204 when they are valid and 400 or 422 with the reasons otherwise.',
	},
	'packages.validateUpload.cocoapods': {
		riskLevel: 'read',
		description:
			'Checks the parameters for creating a CocoaPods package (packages.upload.cocoapods) without creating it. Answers 204 when they are valid and 400 or 422 with the reasons otherwise.',
	},
	'packages.validateUpload.composer': {
		riskLevel: 'read',
		description:
			'Checks the parameters for creating a Composer package (packages.upload.composer) without creating it. Answers 204 when they are valid and 400 or 422 with the reasons otherwise.',
	},
	'packages.validateUpload.conan': {
		riskLevel: 'read',
		description:
			'Checks the parameters for creating a Conan package (packages.upload.conan) without creating it. Answers 204 when they are valid and 400 or 422 with the reasons otherwise.',
	},
	'packages.validateUpload.conda': {
		riskLevel: 'read',
		description:
			'Checks the parameters for creating a Conda package (packages.upload.conda) without creating it. Answers 204 when they are valid and 400 or 422 with the reasons otherwise.',
	},
	'packages.validateUpload.cran': {
		riskLevel: 'read',
		description:
			'Checks the parameters for creating a CRAN package (packages.upload.cran) without creating it. Answers 204 when they are valid and 400 or 422 with the reasons otherwise.',
	},
	'packages.validateUpload.dart': {
		riskLevel: 'read',
		description:
			'Checks the parameters for creating a Dart package (packages.upload.dart) without creating it. Answers 204 when they are valid and 400 or 422 with the reasons otherwise.',
	},
	'packages.validateUpload.deb': {
		riskLevel: 'read',
		description:
			'Checks the parameters for creating a Debian package (packages.upload.deb) without creating it. Answers 204 when they are valid and 400 or 422 with the reasons otherwise.',
	},
	'packages.validateUpload.docker': {
		riskLevel: 'read',
		description:
			'Checks the parameters for creating a Docker package (packages.upload.docker) without creating it. Answers 204 when they are valid and 400 or 422 with the reasons otherwise.',
	},
	'packages.validateUpload.generic': {
		riskLevel: 'read',
		description:
			'Checks the parameters for creating a Generic package (packages.upload.generic) without creating it. Answers 204 when they are valid and 400 or 422 with the reasons otherwise.',
	},
	'packages.validateUpload.go': {
		riskLevel: 'read',
		description:
			'Checks the parameters for creating a Go package (packages.upload.go) without creating it. Answers 204 when they are valid and 400 or 422 with the reasons otherwise.',
	},
	'packages.validateUpload.helm': {
		riskLevel: 'read',
		description:
			'Checks the parameters for creating a Helm package (packages.upload.helm) without creating it. Answers 204 when they are valid and 400 or 422 with the reasons otherwise.',
	},
	'packages.validateUpload.hex': {
		riskLevel: 'read',
		description:
			'Checks the parameters for creating a Hex package (packages.upload.hex) without creating it. Answers 204 when they are valid and 400 or 422 with the reasons otherwise.',
	},
	'packages.validateUpload.huggingface': {
		riskLevel: 'read',
		description:
			'Checks the parameters for creating a Hugging Face package (packages.upload.huggingface) without creating it. Answers 204 when they are valid and 400 or 422 with the reasons otherwise.',
	},
	'packages.validateUpload.luarocks': {
		riskLevel: 'read',
		description:
			'Checks the parameters for creating a LuaRocks package (packages.upload.luarocks) without creating it. Answers 204 when they are valid and 400 or 422 with the reasons otherwise.',
	},
	'packages.validateUpload.maven': {
		riskLevel: 'read',
		description:
			'Checks the parameters for creating a Maven package (packages.upload.maven) without creating it. Answers 204 when they are valid and 400 or 422 with the reasons otherwise.',
	},
	'packages.validateUpload.mcp': {
		riskLevel: 'read',
		description:
			'Checks the parameters for creating a MCP package (packages.upload.mcp) without creating it. Answers 204 when they are valid and 400 or 422 with the reasons otherwise.',
	},
	'packages.validateUpload.nix': {
		riskLevel: 'read',
		description:
			'Checks the parameters for creating a Nix package (packages.upload.nix) without creating it. Answers 204 when they are valid and 400 or 422 with the reasons otherwise.',
	},
	'packages.validateUpload.npm': {
		riskLevel: 'read',
		description:
			'Checks the parameters for creating a npm package (packages.upload.npm) without creating it. Answers 204 when they are valid and 400 or 422 with the reasons otherwise.',
	},
	'packages.validateUpload.nuget': {
		riskLevel: 'read',
		description:
			'Checks the parameters for creating a NuGet package (packages.upload.nuget) without creating it. Answers 204 when they are valid and 400 or 422 with the reasons otherwise.',
	},
	'packages.validateUpload.p2': {
		riskLevel: 'read',
		description:
			'Checks the parameters for creating a P2 package (packages.upload.p2) without creating it. Answers 204 when they are valid and 400 or 422 with the reasons otherwise.',
	},
	'packages.validateUpload.python': {
		riskLevel: 'read',
		description:
			'Checks the parameters for creating a Python package (packages.upload.python) without creating it. Answers 204 when they are valid and 400 or 422 with the reasons otherwise.',
	},
	'packages.validateUpload.raw': {
		riskLevel: 'read',
		description:
			'Checks the parameters for creating a Raw package (packages.upload.raw) without creating it. Answers 204 when they are valid and 400 or 422 with the reasons otherwise.',
	},
	'packages.validateUpload.rpm': {
		riskLevel: 'read',
		description:
			'Checks the parameters for creating a RPM package (packages.upload.rpm) without creating it. Answers 204 when they are valid and 400 or 422 with the reasons otherwise.',
	},
	'packages.validateUpload.ruby': {
		riskLevel: 'read',
		description:
			'Checks the parameters for creating a Ruby package (packages.upload.ruby) without creating it. Answers 204 when they are valid and 400 or 422 with the reasons otherwise.',
	},
	'packages.validateUpload.skills': {
		riskLevel: 'read',
		description:
			'Checks the parameters for creating a AI Skills package (packages.upload.skills) without creating it. Answers 204 when they are valid and 400 or 422 with the reasons otherwise.',
	},
	'packages.validateUpload.swift': {
		riskLevel: 'read',
		description:
			'Checks the parameters for creating a Swift package (packages.upload.swift) without creating it. Answers 204 when they are valid and 400 or 422 with the reasons otherwise.',
	},
	'packages.validateUpload.terraform': {
		riskLevel: 'read',
		description:
			'Checks the parameters for creating a Terraform package (packages.upload.terraform) without creating it. Answers 204 when they are valid and 400 or 422 with the reasons otherwise.',
	},
	'packages.validateUpload.vagrant': {
		riskLevel: 'read',
		description:
			'Checks the parameters for creating a Vagrant package (packages.upload.vagrant) without creating it. Answers 204 when they are valid and 400 or 422 with the reasons otherwise.',
	},
	'policies.actions.create': {
		riskLevel: 'destructive',
		description:
			'Adds an action to a policy, run when the policy matches a package: block the package, set its state (such as quarantined) or add or remove tags, in order of precedence. Returns the action.',
	},
	'policies.actions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes an action from a policy; the policy no longer does it when it matches.',
	},
	'policies.actions.get': {
		riskLevel: 'read',
		description:
			'Returns one action of a policy by its slug_perm: its type, precedence and settings (such as the tags it adds or the package state it sets).',
	},
	'policies.actions.list': {
		riskLevel: 'read',
		description:
			'Lists the actions of a policy (block, set package state, add or remove tags), each with its precedence.',
	},
	'policies.actions.replace': {
		riskLevel: 'destructive',
		description:
			'Replaces an action of a policy (PUT): every field is sent again, and fields left out go back to their defaults. policies.actions.update changes only the fields given.',
	},
	'policies.actions.update': {
		riskLevel: 'destructive',
		description:
			'Changes the given fields of a policy action: its precedence or its settings (the tags it adds or removes, the package state it sets).',
	},
	'policies.create': {
		riskLevel: 'destructive',
		description:
			'Creates a policy in the workspace: a name, the Rego source (rego), and optionally a description, precedence, whether it is enabled and whether it is terminal (stops lower-precedence policies). Add actions with policies.actions.create. Returns the policy.',
	},
	'policies.decisionLogs.get': {
		riskLevel: 'read',
		description:
			"Returns one policy decision log in full by its id: the policy input Cloudsmith evaluated for the package, the policy's output and the actions it ran.",
	},
	'policies.decisionLogs.list': {
		riskLevel: 'read',
		description:
			'Lists policy decision logs created after created_after (or after_id, the exclusive lower bound for incremental reads): for each evaluation, the policy, the package and whether the policy matched.',
	},
	'policies.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a policy and its actions.',
	},
	'policies.get': {
		riskLevel: 'read',
		description: 'Returns one policy of the workspace with its Rego source.',
	},
	'policies.list': {
		riskLevel: 'read',
		description:
			"Lists the workspace's policies (Rego rules evaluated against packages, such as on upload), with their precedence and whether they are enabled.",
	},
	'policies.replace': {
		riskLevel: 'destructive',
		description:
			'Replaces a policy (PUT): name and Rego source are sent again, and optional fields left out go back to their defaults. policies.update changes only the fields given.',
	},
	'policies.simulate': {
		riskLevel: 'read',
		description:
			'Simulates the execution of a Policy to verify its behavior without taking any actions. Before using this endpoint, the Policy to simulate must be created with the creation endpoint. To experiment with the policy, it is recommended to create the policy with disabled=True, so that it does not take effect outside the simulation endpoint. This endpoint evaluates all packages in the workspace and generates a preview decision log for each evaluation. Each log contains: Package metadata provided to the policy engine at runtime.; Output from the user-defined Rego policy. No actions associated with the policy are executed. Instead, the endpoint reports what would happen to each package if the policy were active.',
	},
	'policies.update': {
		riskLevel: 'destructive',
		description:
			'Changes the given fields of a policy: name, description, Rego source, precedence, whether it is enabled or whether it is terminal (no later policy is evaluated after it matches).',
	},
	'policies.validate': {
		riskLevel: 'read',
		description:
			'Check that a Rego policy compiles, without creating or updating anything. Use this to catch syntax and type errors while authoring a policy, before submitting it to the create or update endpoints, which apply the same check. Returns `is_valid`, plus a `findings` list describing each problem with a code, a message and, where known, the line it occurs on. A policy is valid when `findings` contains nothing of severity `error`. The submitted Rego is not stored.',
	},
	'quota.get': {
		riskLevel: 'read',
		description: 'Quota usage for a given namespace.',
	},
	'quota.getHistory': {
		riskLevel: 'read',
		description: 'Quota history for a given namespace.',
	},
	'quota.getOpenSource': {
		riskLevel: 'read',
		description: 'Open-source Quota usage for a given namespace.',
	},
	'quota.getOpenSourceHistory': {
		riskLevel: 'read',
		description: 'Open-source Quota history for a given namespace.',
	},
	'rateLimits.get': {
		riskLevel: 'read',
		description:
			'Returns the rate limits that apply to the current user: per resource, the limit, the requests remaining and when the window resets.',
	},
	'recycleBin.action': {
		riskLevel: 'destructive',
		description:
			'Acts on soft-deleted packages in the recycle bin: restore them, or delete them permanently (no undo). Returns the packages actioned and those that failed.',
	},
	'recycleBin.list': {
		riskLevel: 'read',
		description:
			"Lists soft-deleted packages in the workspace's recycle bin (deleted packages stay there for a while before they are removed for good), filterable by repository.",
	},
	'repos.connected.create': {
		riskLevel: 'destructive',
		description: 'Create a connected repository for this repository.',
	},
	'repos.connected.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a connected repository for this repository.',
	},
	'repos.connected.get': {
		riskLevel: 'read',
		description: 'Retrieve a connected repository for this repository.',
	},
	'repos.connected.list': {
		riskLevel: 'read',
		description: 'List connected repositories for this repository.',
	},
	'repos.connected.replace': {
		riskLevel: 'destructive',
		description: 'Update a connected repository for this repository.',
	},
	'repos.connected.update': {
		riskLevel: 'destructive',
		description: 'Partially update a connected repository for this repository.',
	},
	'repos.create': {
		riskLevel: 'destructive',
		description:
			'Creates a repository in a workspace: a name, and optionally its slug, description, storage region, repository_type_str (Private, Public or Open-Source; a public repository lets anyone download its packages) and its settings for privileges, indexes, proxying, scanning and signing. Returns the repository.',
	},
	'repos.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a repository with all of its packages, entitlement tokens, webhooks and upstreams.',
	},
	'repos.ecdsaKey.get': {
		riskLevel: 'read',
		description: 'Retrieve the active ECDSA key for the Repository.',
	},
	'repos.ecdsaKey.regenerate': {
		riskLevel: 'destructive',
		description: 'Regenerate ECDSA Key for the Repository.',
	},
	'repos.ecdsaKey.set': {
		riskLevel: 'destructive',
		description: 'Set the active ECDSA key for the Repository.',
	},
	'repos.ed25519Key.get': {
		riskLevel: 'read',
		description: 'Retrieve the active Ed25519 key for the Repository.',
	},
	'repos.ed25519Key.regenerate': {
		riskLevel: 'destructive',
		description: 'Regenerate Ed25519 Key for the Repository.',
	},
	'repos.ed25519Key.set': {
		riskLevel: 'destructive',
		description: 'Set the active Ed25519 key for the Repository.',
	},
	'repos.geoip.disable': {
		riskLevel: 'destructive',
		description: 'Disable GeoIP for this repository.',
	},
	'repos.geoip.enable': {
		riskLevel: 'destructive',
		description: 'Enable GeoIP for this repository.',
	},
	'repos.geoip.get': {
		riskLevel: 'read',
		description: 'List all repository geoip rules.',
	},
	'repos.geoip.getStatus': {
		riskLevel: 'read',
		description: 'Retrieve the GeoIP status for this repository.',
	},
	'repos.geoip.replace': {
		riskLevel: 'destructive',
		description: 'Replace repository geoip rules.',
	},
	'repos.geoip.test': {
		riskLevel: 'read',
		description:
			"Test a list of IP addresses against the repository's current GeoIP rules.",
	},
	'repos.geoip.update': {
		riskLevel: 'destructive',
		description: 'Partially update repository geoip rules.',
	},
	'repos.get': {
		riskLevel: 'read',
		description:
			'Returns one repository by its workspace and slug: name, type (public, private or open source), description, storage region, signing keys, privileges and package and download counts.',
	},
	'repos.gpgKey.get': {
		riskLevel: 'read',
		description: 'Retrieve the active GPG key for the Repository.',
	},
	'repos.gpgKey.regenerate': {
		riskLevel: 'destructive',
		description: 'Regenerate GPG Key for the Repository.',
	},
	'repos.gpgKey.set': {
		riskLevel: 'destructive',
		description: 'Set the active GPG key for the Repository.',
	},
	'repos.list': {
		riskLevel: 'read',
		description:
			"Lists every repository the API key's user can see, across workspaces (paged with page and page_size). repos.listForWorkspace lists one workspace's repositories.",
	},
	'repos.listForWorkspace': {
		riskLevel: 'read',
		description: 'Get a list of all repositories within a namespace.',
	},
	'repos.privileges.list': {
		riskLevel: 'read',
		description: 'List all explicity created privileges for the repository.',
	},
	'repos.privileges.replace': {
		riskLevel: 'destructive',
		description:
			'Replace all existing repository privileges with those specified.',
	},
	'repos.privileges.update': {
		riskLevel: 'destructive',
		description: 'Modify privileges for the repository.',
	},
	'repos.retention.get': {
		riskLevel: 'read',
		description: 'Retrieve the retention rules for the repository.',
	},
	'repos.retention.update': {
		riskLevel: 'destructive',
		description:
			'Changes the retention rules of a repository: when retention_enabled is true, Cloudsmith deletes packages beyond the count, age (days) or size limits, grouped by name, format or package type and limited by a package query.',
	},
	'repos.rsaKey.get': {
		riskLevel: 'read',
		description: 'Retrieve the active RSA key for the Repository.',
	},
	'repos.rsaKey.regenerate': {
		riskLevel: 'destructive',
		description: 'Regenerate RSA Key for the Repository.',
	},
	'repos.rsaKey.set': {
		riskLevel: 'destructive',
		description: 'Set the active RSA key for the Repository.',
	},
	'repos.transferRegion': {
		riskLevel: 'destructive',
		description:
			'Moves a repository and its packages to another storage region (storage_region slug, see storageRegions.list). Downloads may be unavailable while it moves.',
	},
	'repos.update': {
		riskLevel: 'destructive',
		description:
			'Changes the given settings of a repository, such as its name, description, repository_type_str (Public makes every package downloadable by anyone), default privileges, proxying, indexes, scanning or signing. Returns the repository.',
	},
	'repos.x509EcdsaCertificate.get': {
		riskLevel: 'read',
		description:
			'Retrieve the active X.509 ECDSA certificate for the Repository.',
	},
	'repos.x509RsaCertificate.get': {
		riskLevel: 'read',
		description:
			'Retrieve the active X.509 RSA certificate for the Repository.',
	},
	'status.check': {
		riskLevel: 'read',
		description:
			'Checks that the API answers: returns a short status message and version. Needs no particular permission.',
	},
	'storageRegions.get': {
		riskLevel: 'read',
		description: 'Get a specific storage region.',
	},
	'storageRegions.list': {
		riskLevel: 'read',
		description: 'Get a list of all available storage regions.',
	},
	'upstreams.alpine.create': {
		riskLevel: 'destructive',
		description:
			'Adds a Alpine upstream to a repository: name and upstream_url, plus how to authenticate to it (auth_mode, auth_username, auth_secret or extra headers), mode (Proxy Only or Cache and Proxy), priority among upstreams, trust level and SSL verification. Returns the upstream.',
	},
	'upstreams.alpine.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes a Alpine upstream from a repository. Packages already cached from it stay.',
	},
	'upstreams.alpine.get': {
		riskLevel: 'destructive',
		description:
			'Returns one Alpine upstream of a repository by its slug_perm, including its custom request headers (extra_header_1/2 with extra_value_1/2, such as an Authorization value) in clear; auth_secret is never returned.',
	},
	'upstreams.alpine.list': {
		riskLevel: 'destructive',
		description:
			'Lists the Alpine upstreams of a repository (paged with page and page_size): each upstream is a remote Alpine source Cloudsmith proxies or caches packages from. Answers include the custom request headers (extra_header_1/2 with extra_value_1/2, such as an Authorization value) in clear; auth_secret is never returned.',
	},
	'upstreams.alpine.replace': {
		riskLevel: 'destructive',
		description:
			'Replaces a Alpine upstream (PUT): every field is sent again, and fields left out go back to their defaults. upstreams.alpine.update changes only the fields given.',
	},
	'upstreams.alpine.update': {
		riskLevel: 'destructive',
		description:
			'Changes the given fields of a Alpine upstream (PATCH), such as its URL, credentials, priority or whether it is active. Returns the upstream.',
	},
	'upstreams.cargo.create': {
		riskLevel: 'destructive',
		description:
			'Adds a Cargo upstream to a repository: name and upstream_url, plus how to authenticate to it (auth_mode, auth_username, auth_secret or extra headers), mode (Proxy Only or Cache and Proxy), priority among upstreams, trust level and SSL verification. Returns the upstream.',
	},
	'upstreams.cargo.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes a Cargo upstream from a repository. Packages already cached from it stay.',
	},
	'upstreams.cargo.get': {
		riskLevel: 'destructive',
		description:
			'Returns one Cargo upstream of a repository by its slug_perm, including its custom request headers (extra_header_1/2 with extra_value_1/2, such as an Authorization value) in clear; auth_secret is never returned.',
	},
	'upstreams.cargo.list': {
		riskLevel: 'destructive',
		description:
			'Lists the Cargo upstreams of a repository (paged with page and page_size): each upstream is a remote Cargo source Cloudsmith proxies or caches packages from. Answers include the custom request headers (extra_header_1/2 with extra_value_1/2, such as an Authorization value) in clear; auth_secret is never returned.',
	},
	'upstreams.cargo.replace': {
		riskLevel: 'destructive',
		description:
			'Replaces a Cargo upstream (PUT): every field is sent again, and fields left out go back to their defaults. upstreams.cargo.update changes only the fields given.',
	},
	'upstreams.cargo.update': {
		riskLevel: 'destructive',
		description:
			'Changes the given fields of a Cargo upstream (PATCH), such as its URL, credentials, priority or whether it is active. Returns the upstream.',
	},
	'upstreams.composer.create': {
		riskLevel: 'destructive',
		description:
			'Adds a Composer upstream to a repository: name and upstream_url, plus how to authenticate to it (auth_mode, auth_username, auth_secret or extra headers), mode (Proxy Only or Cache and Proxy), priority among upstreams, trust level and SSL verification. Returns the upstream.',
	},
	'upstreams.composer.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes a Composer upstream from a repository. Packages already cached from it stay.',
	},
	'upstreams.composer.get': {
		riskLevel: 'destructive',
		description:
			'Returns one Composer upstream of a repository by its slug_perm, including its custom request headers (extra_header_1/2 with extra_value_1/2, such as an Authorization value) in clear; auth_secret is never returned.',
	},
	'upstreams.composer.list': {
		riskLevel: 'destructive',
		description:
			'Lists the Composer upstreams of a repository (paged with page and page_size): each upstream is a remote Composer source Cloudsmith proxies or caches packages from. Answers include the custom request headers (extra_header_1/2 with extra_value_1/2, such as an Authorization value) in clear; auth_secret is never returned.',
	},
	'upstreams.composer.replace': {
		riskLevel: 'destructive',
		description:
			'Replaces a Composer upstream (PUT): every field is sent again, and fields left out go back to their defaults. upstreams.composer.update changes only the fields given.',
	},
	'upstreams.composer.update': {
		riskLevel: 'destructive',
		description:
			'Changes the given fields of a Composer upstream (PATCH), such as its URL, credentials, priority or whether it is active. Returns the upstream.',
	},
	'upstreams.conda.create': {
		riskLevel: 'destructive',
		description:
			'Adds a Conda upstream to a repository: name and upstream_url, plus how to authenticate to it (auth_mode, auth_username, auth_secret or extra headers), mode (Proxy Only or Cache and Proxy), priority among upstreams, trust level and SSL verification. Returns the upstream.',
	},
	'upstreams.conda.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes a Conda upstream from a repository. Packages already cached from it stay.',
	},
	'upstreams.conda.get': {
		riskLevel: 'destructive',
		description:
			'Returns one Conda upstream of a repository by its slug_perm, including its custom request headers (extra_header_1/2 with extra_value_1/2, such as an Authorization value) in clear; auth_secret is never returned.',
	},
	'upstreams.conda.list': {
		riskLevel: 'destructive',
		description:
			'Lists the Conda upstreams of a repository (paged with page and page_size): each upstream is a remote Conda source Cloudsmith proxies or caches packages from. Answers include the custom request headers (extra_header_1/2 with extra_value_1/2, such as an Authorization value) in clear; auth_secret is never returned.',
	},
	'upstreams.conda.replace': {
		riskLevel: 'destructive',
		description:
			'Replaces a Conda upstream (PUT): every field is sent again, and fields left out go back to their defaults. upstreams.conda.update changes only the fields given.',
	},
	'upstreams.conda.update': {
		riskLevel: 'destructive',
		description:
			'Changes the given fields of a Conda upstream (PATCH), such as its URL, credentials, priority or whether it is active. Returns the upstream.',
	},
	'upstreams.cran.create': {
		riskLevel: 'destructive',
		description:
			'Adds a CRAN upstream to a repository: name and upstream_url, plus how to authenticate to it (auth_mode, auth_username, auth_secret or extra headers), mode (Proxy Only or Cache and Proxy), priority among upstreams, trust level and SSL verification. Returns the upstream.',
	},
	'upstreams.cran.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes a CRAN upstream from a repository. Packages already cached from it stay.',
	},
	'upstreams.cran.get': {
		riskLevel: 'destructive',
		description:
			'Returns one CRAN upstream of a repository by its slug_perm, including its custom request headers (extra_header_1/2 with extra_value_1/2, such as an Authorization value) in clear; auth_secret is never returned.',
	},
	'upstreams.cran.list': {
		riskLevel: 'destructive',
		description:
			'Lists the CRAN upstreams of a repository (paged with page and page_size): each upstream is a remote CRAN source Cloudsmith proxies or caches packages from. Answers include the custom request headers (extra_header_1/2 with extra_value_1/2, such as an Authorization value) in clear; auth_secret is never returned.',
	},
	'upstreams.cran.replace': {
		riskLevel: 'destructive',
		description:
			'Replaces a CRAN upstream (PUT): every field is sent again, and fields left out go back to their defaults. upstreams.cran.update changes only the fields given.',
	},
	'upstreams.cran.update': {
		riskLevel: 'destructive',
		description:
			'Changes the given fields of a CRAN upstream (PATCH), such as its URL, credentials, priority or whether it is active. Returns the upstream.',
	},
	'upstreams.dart.create': {
		riskLevel: 'destructive',
		description:
			'Adds a Dart upstream to a repository: name and upstream_url, plus how to authenticate to it (auth_mode, auth_username, auth_secret or extra headers), mode (Proxy Only or Cache and Proxy), priority among upstreams, trust level and SSL verification. Returns the upstream.',
	},
	'upstreams.dart.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes a Dart upstream from a repository. Packages already cached from it stay.',
	},
	'upstreams.dart.get': {
		riskLevel: 'destructive',
		description:
			'Returns one Dart upstream of a repository by its slug_perm, including its custom request headers (extra_header_1/2 with extra_value_1/2, such as an Authorization value) in clear; auth_secret is never returned.',
	},
	'upstreams.dart.list': {
		riskLevel: 'destructive',
		description:
			'Lists the Dart upstreams of a repository (paged with page and page_size): each upstream is a remote Dart source Cloudsmith proxies or caches packages from. Answers include the custom request headers (extra_header_1/2 with extra_value_1/2, such as an Authorization value) in clear; auth_secret is never returned.',
	},
	'upstreams.dart.replace': {
		riskLevel: 'destructive',
		description:
			'Replaces a Dart upstream (PUT): every field is sent again, and fields left out go back to their defaults. upstreams.dart.update changes only the fields given.',
	},
	'upstreams.dart.update': {
		riskLevel: 'destructive',
		description:
			'Changes the given fields of a Dart upstream (PATCH), such as its URL, credentials, priority or whether it is active. Returns the upstream.',
	},
	'upstreams.deb.create': {
		riskLevel: 'destructive',
		description:
			'Adds a Debian upstream to a repository: name and upstream_url, plus how to authenticate to it (auth_mode, auth_username, auth_secret or extra headers), mode (Proxy Only or Cache and Proxy), priority among upstreams, trust level and SSL verification. Returns the upstream.',
	},
	'upstreams.deb.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes a Debian upstream from a repository. Packages already cached from it stay.',
	},
	'upstreams.deb.get': {
		riskLevel: 'destructive',
		description:
			'Returns one Debian upstream of a repository by its slug_perm, including its custom request headers (extra_header_1/2 with extra_value_1/2, such as an Authorization value) in clear; auth_secret is never returned.',
	},
	'upstreams.deb.list': {
		riskLevel: 'destructive',
		description:
			'Lists the Debian upstreams of a repository (paged with page and page_size): each upstream is a remote Debian source Cloudsmith proxies or caches packages from. Answers include the custom request headers (extra_header_1/2 with extra_value_1/2, such as an Authorization value) in clear; auth_secret is never returned.',
	},
	'upstreams.deb.replace': {
		riskLevel: 'destructive',
		description:
			'Replaces a Debian upstream (PUT): every field is sent again, and fields left out go back to their defaults. upstreams.deb.update changes only the fields given.',
	},
	'upstreams.deb.update': {
		riskLevel: 'destructive',
		description:
			'Changes the given fields of a Debian upstream (PATCH), such as its URL, credentials, priority or whether it is active. Returns the upstream.',
	},
	'upstreams.docker.create': {
		riskLevel: 'destructive',
		description:
			'Adds a Docker upstream to a repository: name and upstream_url, plus how to authenticate to it (auth_mode, auth_username, auth_secret or extra headers), mode (Proxy Only or Cache and Proxy), priority among upstreams, trust level and SSL verification. Returns the upstream.',
	},
	'upstreams.docker.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes a Docker upstream from a repository. Packages already cached from it stay.',
	},
	'upstreams.docker.get': {
		riskLevel: 'destructive',
		description:
			'Returns one Docker upstream of a repository by its slug_perm, including its custom request headers (extra_header_1/2 with extra_value_1/2, such as an Authorization value) in clear; auth_secret is never returned.',
	},
	'upstreams.docker.list': {
		riskLevel: 'destructive',
		description:
			'Lists the Docker upstreams of a repository (paged with page and page_size): each upstream is a remote Docker source Cloudsmith proxies or caches packages from. Answers include the custom request headers (extra_header_1/2 with extra_value_1/2, such as an Authorization value) in clear; auth_secret is never returned.',
	},
	'upstreams.docker.replace': {
		riskLevel: 'destructive',
		description:
			'Replaces a Docker upstream (PUT): every field is sent again, and fields left out go back to their defaults. upstreams.docker.update changes only the fields given.',
	},
	'upstreams.docker.update': {
		riskLevel: 'destructive',
		description:
			'Changes the given fields of a Docker upstream (PATCH), such as its URL, credentials, priority or whether it is active. Returns the upstream.',
	},
	'upstreams.generic.create': {
		riskLevel: 'destructive',
		description:
			'Adds a Generic upstream to a repository: name and upstream_url, plus how to authenticate to it (auth_mode, auth_username, auth_secret or extra headers), mode (Proxy Only or Cache and Proxy), priority among upstreams, trust level and SSL verification. Returns the upstream.',
	},
	'upstreams.generic.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes a Generic upstream from a repository. Packages already cached from it stay.',
	},
	'upstreams.generic.get': {
		riskLevel: 'destructive',
		description:
			'Returns one Generic upstream of a repository by its slug_perm, including its custom request headers (extra_header_1/2 with extra_value_1/2, such as an Authorization value) in clear; auth_secret is never returned.',
	},
	'upstreams.generic.list': {
		riskLevel: 'destructive',
		description:
			'Lists the Generic upstreams of a repository (paged with page and page_size): each upstream is a remote Generic source Cloudsmith proxies or caches packages from. Answers include the custom request headers (extra_header_1/2 with extra_value_1/2, such as an Authorization value) in clear; auth_secret is never returned.',
	},
	'upstreams.generic.replace': {
		riskLevel: 'destructive',
		description:
			'Replaces a Generic upstream (PUT): every field is sent again, and fields left out go back to their defaults. upstreams.generic.update changes only the fields given.',
	},
	'upstreams.generic.update': {
		riskLevel: 'destructive',
		description:
			'Changes the given fields of a Generic upstream (PATCH), such as its URL, credentials, priority or whether it is active. Returns the upstream.',
	},
	'upstreams.go.create': {
		riskLevel: 'destructive',
		description:
			'Adds a Go upstream to a repository: name and upstream_url, plus how to authenticate to it (auth_mode, auth_username, auth_secret or extra headers), mode (Proxy Only or Cache and Proxy), priority among upstreams, trust level and SSL verification. Returns the upstream.',
	},
	'upstreams.go.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes a Go upstream from a repository. Packages already cached from it stay.',
	},
	'upstreams.go.get': {
		riskLevel: 'destructive',
		description:
			'Returns one Go upstream of a repository by its slug_perm, including its custom request headers (extra_header_1/2 with extra_value_1/2, such as an Authorization value) in clear; auth_secret is never returned.',
	},
	'upstreams.go.list': {
		riskLevel: 'destructive',
		description:
			'Lists the Go upstreams of a repository (paged with page and page_size): each upstream is a remote Go source Cloudsmith proxies or caches packages from. Answers include the custom request headers (extra_header_1/2 with extra_value_1/2, such as an Authorization value) in clear; auth_secret is never returned.',
	},
	'upstreams.go.replace': {
		riskLevel: 'destructive',
		description:
			'Replaces a Go upstream (PUT): every field is sent again, and fields left out go back to their defaults. upstreams.go.update changes only the fields given.',
	},
	'upstreams.go.update': {
		riskLevel: 'destructive',
		description:
			'Changes the given fields of a Go upstream (PATCH), such as its URL, credentials, priority or whether it is active. Returns the upstream.',
	},
	'upstreams.helm.create': {
		riskLevel: 'destructive',
		description:
			'Adds a Helm upstream to a repository: name and upstream_url, plus how to authenticate to it (auth_mode, auth_username, auth_secret or extra headers), mode (Proxy Only or Cache and Proxy), priority among upstreams, trust level and SSL verification. Returns the upstream.',
	},
	'upstreams.helm.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes a Helm upstream from a repository. Packages already cached from it stay.',
	},
	'upstreams.helm.get': {
		riskLevel: 'destructive',
		description:
			'Returns one Helm upstream of a repository by its slug_perm, including its custom request headers (extra_header_1/2 with extra_value_1/2, such as an Authorization value) in clear; auth_secret is never returned.',
	},
	'upstreams.helm.list': {
		riskLevel: 'destructive',
		description:
			'Lists the Helm upstreams of a repository (paged with page and page_size): each upstream is a remote Helm source Cloudsmith proxies or caches packages from. Answers include the custom request headers (extra_header_1/2 with extra_value_1/2, such as an Authorization value) in clear; auth_secret is never returned.',
	},
	'upstreams.helm.replace': {
		riskLevel: 'destructive',
		description:
			'Replaces a Helm upstream (PUT): every field is sent again, and fields left out go back to their defaults. upstreams.helm.update changes only the fields given.',
	},
	'upstreams.helm.update': {
		riskLevel: 'destructive',
		description:
			'Changes the given fields of a Helm upstream (PATCH), such as its URL, credentials, priority or whether it is active. Returns the upstream.',
	},
	'upstreams.hex.create': {
		riskLevel: 'destructive',
		description:
			'Adds a Hex upstream to a repository: name and upstream_url, plus how to authenticate to it (auth_mode, auth_username, auth_secret or extra headers), mode (Proxy Only or Cache and Proxy), priority among upstreams, trust level and SSL verification. Returns the upstream.',
	},
	'upstreams.hex.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes a Hex upstream from a repository. Packages already cached from it stay.',
	},
	'upstreams.hex.get': {
		riskLevel: 'destructive',
		description:
			'Returns one Hex upstream of a repository by its slug_perm, including its custom request headers (extra_header_1/2 with extra_value_1/2, such as an Authorization value) in clear; auth_secret is never returned.',
	},
	'upstreams.hex.list': {
		riskLevel: 'destructive',
		description:
			'Lists the Hex upstreams of a repository (paged with page and page_size): each upstream is a remote Hex source Cloudsmith proxies or caches packages from. Answers include the custom request headers (extra_header_1/2 with extra_value_1/2, such as an Authorization value) in clear; auth_secret is never returned.',
	},
	'upstreams.hex.replace': {
		riskLevel: 'destructive',
		description:
			'Replaces a Hex upstream (PUT): every field is sent again, and fields left out go back to their defaults. upstreams.hex.update changes only the fields given.',
	},
	'upstreams.hex.update': {
		riskLevel: 'destructive',
		description:
			'Changes the given fields of a Hex upstream (PATCH), such as its URL, credentials, priority or whether it is active. Returns the upstream.',
	},
	'upstreams.huggingface.create': {
		riskLevel: 'destructive',
		description:
			'Adds a Hugging Face upstream to a repository: name and upstream_url, plus how to authenticate to it (auth_mode, auth_username, auth_secret or extra headers), mode (Proxy Only or Cache and Proxy), priority among upstreams, trust level and SSL verification. Returns the upstream.',
	},
	'upstreams.huggingface.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes a Hugging Face upstream from a repository. Packages already cached from it stay.',
	},
	'upstreams.huggingface.get': {
		riskLevel: 'destructive',
		description:
			'Returns one Hugging Face upstream of a repository by its slug_perm, including its custom request headers (extra_header_1/2 with extra_value_1/2, such as an Authorization value) in clear; auth_secret is never returned.',
	},
	'upstreams.huggingface.list': {
		riskLevel: 'destructive',
		description:
			'Lists the Hugging Face upstreams of a repository (paged with page and page_size): each upstream is a remote Hugging Face source Cloudsmith proxies or caches packages from. Answers include the custom request headers (extra_header_1/2 with extra_value_1/2, such as an Authorization value) in clear; auth_secret is never returned.',
	},
	'upstreams.huggingface.replace': {
		riskLevel: 'destructive',
		description:
			'Replaces a Hugging Face upstream (PUT): every field is sent again, and fields left out go back to their defaults. upstreams.huggingface.update changes only the fields given.',
	},
	'upstreams.huggingface.update': {
		riskLevel: 'destructive',
		description:
			'Changes the given fields of a Hugging Face upstream (PATCH), such as its URL, credentials, priority or whether it is active. Returns the upstream.',
	},
	'upstreams.maven.create': {
		riskLevel: 'destructive',
		description:
			'Adds a Maven upstream to a repository: name and upstream_url, plus how to authenticate to it (auth_mode, auth_username, auth_secret or extra headers), mode (Proxy Only or Cache and Proxy), priority among upstreams, trust level and SSL verification. Returns the upstream.',
	},
	'upstreams.maven.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes a Maven upstream from a repository. Packages already cached from it stay.',
	},
	'upstreams.maven.get': {
		riskLevel: 'destructive',
		description:
			'Returns one Maven upstream of a repository by its slug_perm, including its custom request headers (extra_header_1/2 with extra_value_1/2, such as an Authorization value) in clear; auth_secret is never returned.',
	},
	'upstreams.maven.list': {
		riskLevel: 'destructive',
		description:
			'Lists the Maven upstreams of a repository (paged with page and page_size): each upstream is a remote Maven source Cloudsmith proxies or caches packages from. Answers include the custom request headers (extra_header_1/2 with extra_value_1/2, such as an Authorization value) in clear; auth_secret is never returned.',
	},
	'upstreams.maven.replace': {
		riskLevel: 'destructive',
		description:
			'Replaces a Maven upstream (PUT): every field is sent again, and fields left out go back to their defaults. upstreams.maven.update changes only the fields given.',
	},
	'upstreams.maven.update': {
		riskLevel: 'destructive',
		description:
			'Changes the given fields of a Maven upstream (PATCH), such as its URL, credentials, priority or whether it is active. Returns the upstream.',
	},
	'upstreams.nix.create': {
		riskLevel: 'destructive',
		description:
			'Adds a Nix upstream to a repository: name and upstream_url, plus how to authenticate to it (auth_mode, auth_username, auth_secret or extra headers), mode (Proxy Only or Cache and Proxy), priority among upstreams, trust level and SSL verification. Returns the upstream.',
	},
	'upstreams.nix.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes a Nix upstream from a repository. Packages already cached from it stay.',
	},
	'upstreams.nix.get': {
		riskLevel: 'destructive',
		description:
			'Returns one Nix upstream of a repository by its slug_perm, including its custom request headers (extra_header_1/2 with extra_value_1/2, such as an Authorization value) in clear; auth_secret is never returned.',
	},
	'upstreams.nix.list': {
		riskLevel: 'destructive',
		description:
			'Lists the Nix upstreams of a repository (paged with page and page_size): each upstream is a remote Nix source Cloudsmith proxies or caches packages from. Answers include the custom request headers (extra_header_1/2 with extra_value_1/2, such as an Authorization value) in clear; auth_secret is never returned.',
	},
	'upstreams.nix.replace': {
		riskLevel: 'destructive',
		description:
			'Replaces a Nix upstream (PUT): every field is sent again, and fields left out go back to their defaults. upstreams.nix.update changes only the fields given.',
	},
	'upstreams.nix.update': {
		riskLevel: 'destructive',
		description:
			'Changes the given fields of a Nix upstream (PATCH), such as its URL, credentials, priority or whether it is active. Returns the upstream.',
	},
	'upstreams.npm.create': {
		riskLevel: 'destructive',
		description:
			'Adds a npm upstream to a repository: name and upstream_url, plus how to authenticate to it (auth_mode, auth_username, auth_secret or extra headers), mode (Proxy Only or Cache and Proxy), priority among upstreams, trust level and SSL verification. Returns the upstream.',
	},
	'upstreams.npm.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes a npm upstream from a repository. Packages already cached from it stay.',
	},
	'upstreams.npm.get': {
		riskLevel: 'destructive',
		description:
			'Returns one npm upstream of a repository by its slug_perm, including its custom request headers (extra_header_1/2 with extra_value_1/2, such as an Authorization value) in clear; auth_secret is never returned.',
	},
	'upstreams.npm.list': {
		riskLevel: 'destructive',
		description:
			'Lists the npm upstreams of a repository (paged with page and page_size): each upstream is a remote npm source Cloudsmith proxies or caches packages from. Answers include the custom request headers (extra_header_1/2 with extra_value_1/2, such as an Authorization value) in clear; auth_secret is never returned.',
	},
	'upstreams.npm.replace': {
		riskLevel: 'destructive',
		description:
			'Replaces a npm upstream (PUT): every field is sent again, and fields left out go back to their defaults. upstreams.npm.update changes only the fields given.',
	},
	'upstreams.npm.update': {
		riskLevel: 'destructive',
		description:
			'Changes the given fields of a npm upstream (PATCH), such as its URL, credentials, priority or whether it is active. Returns the upstream.',
	},
	'upstreams.nuget.create': {
		riskLevel: 'destructive',
		description:
			'Adds a NuGet upstream to a repository: name and upstream_url, plus how to authenticate to it (auth_mode, auth_username, auth_secret or extra headers), mode (Proxy Only or Cache and Proxy), priority among upstreams, trust level and SSL verification. Returns the upstream.',
	},
	'upstreams.nuget.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes a NuGet upstream from a repository. Packages already cached from it stay.',
	},
	'upstreams.nuget.get': {
		riskLevel: 'destructive',
		description:
			'Returns one NuGet upstream of a repository by its slug_perm, including its custom request headers (extra_header_1/2 with extra_value_1/2, such as an Authorization value) in clear; auth_secret is never returned.',
	},
	'upstreams.nuget.list': {
		riskLevel: 'destructive',
		description:
			'Lists the NuGet upstreams of a repository (paged with page and page_size): each upstream is a remote NuGet source Cloudsmith proxies or caches packages from. Answers include the custom request headers (extra_header_1/2 with extra_value_1/2, such as an Authorization value) in clear; auth_secret is never returned.',
	},
	'upstreams.nuget.replace': {
		riskLevel: 'destructive',
		description:
			'Replaces a NuGet upstream (PUT): every field is sent again, and fields left out go back to their defaults. upstreams.nuget.update changes only the fields given.',
	},
	'upstreams.nuget.update': {
		riskLevel: 'destructive',
		description:
			'Changes the given fields of a NuGet upstream (PATCH), such as its URL, credentials, priority or whether it is active. Returns the upstream.',
	},
	'upstreams.python.create': {
		riskLevel: 'destructive',
		description:
			'Adds a Python upstream to a repository: name and upstream_url, plus how to authenticate to it (auth_mode, auth_username, auth_secret or extra headers), mode (Proxy Only or Cache and Proxy), priority among upstreams, trust level and SSL verification. Returns the upstream.',
	},
	'upstreams.python.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes a Python upstream from a repository. Packages already cached from it stay.',
	},
	'upstreams.python.get': {
		riskLevel: 'destructive',
		description:
			'Returns one Python upstream of a repository by its slug_perm, including its custom request headers (extra_header_1/2 with extra_value_1/2, such as an Authorization value) in clear; auth_secret is never returned.',
	},
	'upstreams.python.list': {
		riskLevel: 'destructive',
		description:
			'Lists the Python upstreams of a repository (paged with page and page_size): each upstream is a remote Python source Cloudsmith proxies or caches packages from. Answers include the custom request headers (extra_header_1/2 with extra_value_1/2, such as an Authorization value) in clear; auth_secret is never returned.',
	},
	'upstreams.python.replace': {
		riskLevel: 'destructive',
		description:
			'Replaces a Python upstream (PUT): every field is sent again, and fields left out go back to their defaults. upstreams.python.update changes only the fields given.',
	},
	'upstreams.python.update': {
		riskLevel: 'destructive',
		description:
			'Changes the given fields of a Python upstream (PATCH), such as its URL, credentials, priority or whether it is active. Returns the upstream.',
	},
	'upstreams.rpm.create': {
		riskLevel: 'destructive',
		description:
			'Adds a RPM upstream to a repository: name and upstream_url, plus how to authenticate to it (auth_mode, auth_username, auth_secret or extra headers), mode (Proxy Only or Cache and Proxy), priority among upstreams, trust level and SSL verification. Returns the upstream.',
	},
	'upstreams.rpm.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes a RPM upstream from a repository. Packages already cached from it stay.',
	},
	'upstreams.rpm.get': {
		riskLevel: 'destructive',
		description:
			'Returns one RPM upstream of a repository by its slug_perm, including its custom request headers (extra_header_1/2 with extra_value_1/2, such as an Authorization value) in clear; auth_secret is never returned.',
	},
	'upstreams.rpm.list': {
		riskLevel: 'destructive',
		description:
			'Lists the RPM upstreams of a repository (paged with page and page_size): each upstream is a remote RPM source Cloudsmith proxies or caches packages from. Answers include the custom request headers (extra_header_1/2 with extra_value_1/2, such as an Authorization value) in clear; auth_secret is never returned.',
	},
	'upstreams.rpm.replace': {
		riskLevel: 'destructive',
		description:
			'Replaces a RPM upstream (PUT): every field is sent again, and fields left out go back to their defaults. upstreams.rpm.update changes only the fields given.',
	},
	'upstreams.rpm.update': {
		riskLevel: 'destructive',
		description:
			'Changes the given fields of a RPM upstream (PATCH), such as its URL, credentials, priority or whether it is active. Returns the upstream.',
	},
	'upstreams.ruby.create': {
		riskLevel: 'destructive',
		description:
			'Adds a Ruby upstream to a repository: name and upstream_url, plus how to authenticate to it (auth_mode, auth_username, auth_secret or extra headers), mode (Proxy Only or Cache and Proxy), priority among upstreams, trust level and SSL verification. Returns the upstream.',
	},
	'upstreams.ruby.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes a Ruby upstream from a repository. Packages already cached from it stay.',
	},
	'upstreams.ruby.get': {
		riskLevel: 'destructive',
		description:
			'Returns one Ruby upstream of a repository by its slug_perm, including its custom request headers (extra_header_1/2 with extra_value_1/2, such as an Authorization value) in clear; auth_secret is never returned.',
	},
	'upstreams.ruby.list': {
		riskLevel: 'destructive',
		description:
			'Lists the Ruby upstreams of a repository (paged with page and page_size): each upstream is a remote Ruby source Cloudsmith proxies or caches packages from. Answers include the custom request headers (extra_header_1/2 with extra_value_1/2, such as an Authorization value) in clear; auth_secret is never returned.',
	},
	'upstreams.ruby.replace': {
		riskLevel: 'destructive',
		description:
			'Replaces a Ruby upstream (PUT): every field is sent again, and fields left out go back to their defaults. upstreams.ruby.update changes only the fields given.',
	},
	'upstreams.ruby.update': {
		riskLevel: 'destructive',
		description:
			'Changes the given fields of a Ruby upstream (PATCH), such as its URL, credentials, priority or whether it is active. Returns the upstream.',
	},
	'upstreams.skills.create': {
		riskLevel: 'destructive',
		description:
			'Adds a AI Skills upstream to a repository: name and upstream_url, plus how to authenticate to it (auth_mode, auth_username, auth_secret or extra headers), mode (Proxy Only or Cache and Proxy), priority among upstreams, trust level and SSL verification. Returns the upstream.',
	},
	'upstreams.skills.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes a AI Skills upstream from a repository. Packages already cached from it stay.',
	},
	'upstreams.skills.get': {
		riskLevel: 'destructive',
		description:
			'Returns one AI Skills upstream of a repository by its slug_perm, including its custom request headers (extra_header_1/2 with extra_value_1/2, such as an Authorization value) in clear; auth_secret is never returned.',
	},
	'upstreams.skills.list': {
		riskLevel: 'destructive',
		description:
			'Lists the AI Skills upstreams of a repository (paged with page and page_size): each upstream is a remote AI Skills source Cloudsmith proxies or caches packages from. Answers include the custom request headers (extra_header_1/2 with extra_value_1/2, such as an Authorization value) in clear; auth_secret is never returned.',
	},
	'upstreams.skills.replace': {
		riskLevel: 'destructive',
		description:
			'Replaces a AI Skills upstream (PUT): every field is sent again, and fields left out go back to their defaults. upstreams.skills.update changes only the fields given.',
	},
	'upstreams.skills.update': {
		riskLevel: 'destructive',
		description:
			'Changes the given fields of a AI Skills upstream (PATCH), such as its URL, credentials, priority or whether it is active. Returns the upstream.',
	},
	'upstreams.swift.create': {
		riskLevel: 'destructive',
		description:
			'Adds a Swift upstream to a repository: name and upstream_url, plus how to authenticate to it (auth_mode, auth_username, auth_secret or extra headers), mode (Proxy Only or Cache and Proxy), priority among upstreams, trust level and SSL verification. Returns the upstream.',
	},
	'upstreams.swift.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes a Swift upstream from a repository. Packages already cached from it stay.',
	},
	'upstreams.swift.get': {
		riskLevel: 'destructive',
		description:
			'Returns one Swift upstream of a repository by its slug_perm, including its custom request headers (extra_header_1/2 with extra_value_1/2, such as an Authorization value) in clear; auth_secret is never returned.',
	},
	'upstreams.swift.list': {
		riskLevel: 'destructive',
		description:
			'Lists the Swift upstreams of a repository (paged with page and page_size): each upstream is a remote Swift source Cloudsmith proxies or caches packages from. Answers include the custom request headers (extra_header_1/2 with extra_value_1/2, such as an Authorization value) in clear; auth_secret is never returned.',
	},
	'upstreams.swift.replace': {
		riskLevel: 'destructive',
		description:
			'Replaces a Swift upstream (PUT): every field is sent again, and fields left out go back to their defaults. upstreams.swift.update changes only the fields given.',
	},
	'upstreams.swift.update': {
		riskLevel: 'destructive',
		description:
			'Changes the given fields of a Swift upstream (PATCH), such as its URL, credentials, priority or whether it is active. Returns the upstream.',
	},
	'user.apiKeys.create': {
		riskLevel: 'destructive',
		description:
			'Creates an API key for the current user. Returns it with the key value (a secret).',
	},
	'user.apiKeys.list': {
		riskLevel: 'read',
		description:
			"Lists the current user's API keys (paged with page and page_size): slug_perm, when each was created and the key masked to its last characters.",
	},
	'user.apiKeys.refresh': {
		riskLevel: 'destructive',
		description:
			"Replaces one of the current user's API keys with a new one: the old key stops working, including for this plugin if it is the key in use. Returns the new key.",
	},
	'user.get': {
		riskLevel: 'read',
		description: 'Provide a brief for the current user (if any).',
	},
	'users.getProfile': {
		riskLevel: 'read',
		description: 'Provide a brief for the specified user (if any).',
	},
	'vulnerablePackages.listForRepo': {
		riskLevel: 'read',
		description: 'OSV advisory data for a specific repo.',
	},
	'vulnerablePackages.listForWorkspace': {
		riskLevel: 'read',
		description: 'OSV advisory data for a specific workspace.',
	},
	'webhooks.create': {
		riskLevel: 'destructive',
		description:
			"Creates a webhook in a repository: target_url, the events to send (ping and package events such as package.created, package.synced, package.deleted), the payload format (request_body_format 0 = JSON object, the format the plugin's webhooks read) and templates (send [] for none). Set signature_key to the webhook secret stored on the connected account: Cloudsmith signs each delivery with it (X-Cloudsmith-Signature, an HMAC-SHA1 hex digest of the body). Returns the webhook.",
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a webhook from a repository; Cloudsmith stops sending its events.',
	},
	'webhooks.get': {
		riskLevel: 'read',
		description:
			'Returns one webhook of a repository by its slug_perm: target URL in full, subscribed events, payload format and templates, package query, whether it is active and the last response Cloudsmith got. The signature key and secret header value are never returned.',
	},
	'webhooks.list': {
		riskLevel: 'read',
		description:
			"Lists a repository's webhooks (paged with page and page_size), each with its target URL in full, subscribed events, payload format and last response. The signature key and secret header value are never returned.",
	},
	'webhooks.update': {
		riskLevel: 'destructive',
		description:
			'Changes the given fields of a webhook: target URL, events, payload format and templates, package query, signature key, secret header and value, SSL verification or whether it is active.',
	},
	'workspaces.listDomains': {
		riskLevel: 'read',
		description:
			'List active custom and Cloudsmith-owned domains available to a workspace. Cloudsmith-owned domains are the shared hostnames every workspace can use; custom domains are listed when enabled and validated, regardless of subscription status. Workspace membership is required, including for service accounts. Discovering a domain does not grant repository access. For client setup, pass both `repository` and `domain_type`, then take the first result as the preferred domain for that repository and purpose. Without `repository`, the response is a workspace-wide inventory: a `REPOSITORY` domain must only be used for the repository named in that entry. The endpoint returns results in preference order: `REPOSITORY` domains come first, then `WORKSPACE` domains, then `GLOBAL` domains. Within each custom domain scope, primary domains come before the rest, then the oldest domain comes first.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof cloudsmithEndpointsNested
>;
