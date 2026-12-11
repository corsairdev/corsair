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
		getProfile: op('user.getProfile'),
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
	'user.getProfile': cloudsmithSchemaEntry('user.getProfile'),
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
			'Lists package log events in a workspace (uploads, downloads, copies, moves, deletes, quarantines, syncs), filterable by time window (start_time, end_time), action, actor, repository, package, format and a search query. Paged with page (from 1) and page_size; a page shorter than page_size is the last.',
	},
	'auditLog.listForRepo': {
		riskLevel: 'read',
		description:
			"Lists a repository's audit log: who did what and when (actor, IP address and location, event, the object it touched), newest first, filterable with a search query. Paged with page (from 1) and page_size; a page shorter than page_size is the last.",
	},
	'auditLog.listForWorkspace': {
		riskLevel: 'read',
		description:
			"Lists the workspace's audit log: who did what and when (actor, IP address and location, event, the object and target it touched), newest first, filterable with a search query. Paged with page (from 1) and page_size; a page shorter than page_size is the last.",
	},
	'badges.getVersion': {
		riskLevel: 'read',
		description:
			'Returns the latest version of a package (or package group) as a badge: shields.io-style JSON or an SVG, styled with label, color, logo and style. badge_token reads a private repository.',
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
		description:
			'Lists the distributions Cloudsmith supports (Debian, Ubuntu, RedHat and others) with their format and versions; a distro version slug goes in the distribution field of a deb or rpm upload.',
	},
	'entitlements.create': {
		riskLevel: 'destructive',
		description:
			'Creates an entitlement token in a repository: a name and optional limits (bandwidth, downloads, clients, date range, package and path queries). The token grants download access to the private repository. Returns it with the token.',
	},
	'entitlements.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes an entitlement token from a repository; clients that download with it get 401 from then on.',
	},
	'entitlements.disable': {
		riskLevel: 'destructive',
		description:
			'Turns an entitlement token off: downloads with it are refused until entitlements.enable turns it back on.',
	},
	'entitlements.enable': {
		riskLevel: 'destructive',
		description:
			'Turns a disabled entitlement token back on, so downloads with it work again within its limits. entitlements.disable turns it off.',
	},
	'entitlements.get': {
		riskLevel: 'destructive',
		description:
			'Returns one entitlement token of a repository with its limits and usage. The token itself (a download credential) comes back masked unless show_tokens is true.',
	},
	'entitlements.list': {
		riskLevel: 'destructive',
		description:
			"Lists a repository's entitlement tokens, filtered by query and active, with each token's limits and usage. The token itself, which grants download access to the private repository, comes back masked unless show_tokens is true. Paged with page (from 1) and page_size; a page shorter than page_size is the last.",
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
			"Sets whether an entitlement token can also read the repository's private broadcasts (access_private_broadcasts true or false).",
	},
	'entitlements.update': {
		riskLevel: 'destructive',
		description:
			'Changes the given fields of an entitlement token: name, whether it is active, download limits (bandwidth, date range, number of clients or downloads, package and path queries), scheduled reset and EULA requirement. show_tokens returns the token in clear.',
	},
	'files.abort': {
		riskLevel: 'write',
		description:
			'Abandons a multipart upload started with files.create (method put_parts); Cloudsmith drops the parts uploaded so far.',
	},
	'files.complete': {
		riskLevel: 'write',
		description:
			"Finishes a multipart upload once every part is sent (files.getInfo gives each part's URL); the identifier it returns is the package_file for packages.upload.<format>.",
	},
	'files.create': {
		riskLevel: 'write',
		description:
			'Starts a file upload for a package: give the filename (and its md5 or sha256 checksum). Returns upload_url, upload_fields and an identifier: send the file to upload_url (a POST with the upload_fields as form fields, or a PUT, per upload_querystring and method), then pass the identifier as package_file to packages.upload.<format>. Large files can use multipart upload (method put_parts, files.getInfo, files.complete).',
	},
	'files.getInfo': {
		riskLevel: 'read',
		description:
			'Returns the upload URL and query string for one part (part_number) of a multipart upload started with files.create.',
	},
	'files.validate': {
		riskLevel: 'read',
		description:
			'Checks the parameters for files.create (filename, checksums, method) without starting an upload. Answers 204 when they are valid and 400 with the reasons otherwise.',
	},
	'formats.get': {
		riskLevel: 'read',
		description:
			'Returns one package format Cloudsmith supports (such as npm or docker): its file extensions, distributions, what it supports and whether it needs a paid plan.',
	},
	'formats.list': {
		riskLevel: 'read',
		description:
			'Lists the package formats Cloudsmith supports, with their file extensions, distributions, what each supports and whether it needs a paid plan.',
	},
	'metrics.entitlements.listForRepo': {
		riskLevel: 'read',
		description:
			"Returns download metrics for a repository's entitlement tokens: active and inactive tokens and their bandwidth, filterable by date range (start, finish) and tokens. Paged with page (from 1) and page_size; a page shorter than page_size is the last.",
	},
	'metrics.entitlements.listForWorkspace': {
		riskLevel: 'read',
		description:
			"Returns download metrics for the workspace's entitlement tokens: active and inactive tokens and their bandwidth, filterable by date range (start, finish) and tokens. Paged with page (from 1) and page_size; a page shorter than page_size is the last.",
	},
	'metrics.packages.list': {
		riskLevel: 'read',
		description:
			"Returns download metrics for a repository's packages: downloads and bandwidth per package, filterable by date range (start, finish) and packages. Paged with page (from 1) and page_size; a page shorter than page_size is the last.",
	},
	'namespaces.get': {
		riskLevel: 'read',
		description:
			"Returns a namespace you belong to (your user or an organization's workspace) by slug: name, slug_perm and type.",
	},
	'namespaces.list': {
		riskLevel: 'read',
		description:
			'Lists the namespaces you belong to: your user namespace and the workspaces of your organizations. Paged with page (from 1) and page_size; a page shorter than page_size is the last.',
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
		description:
			"Lists the organization's custom domains with their DNS and certificate records, whether each is enabled, validated and primary, and the repository it serves. Paged with page (from 1) and page_size; a page shorter than page_size is the last.",
	},
	'orgs.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the organization with every repository, package, entitlement token, team and service account in it. There is no undo.',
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
			'Deletes a package deny policy: the packages its query matched are no longer blocked by it.',
	},
	'orgs.denyPolicies.get': {
		riskLevel: 'read',
		description:
			'Returns one package deny policy by its slug_perm: name, package query (the packages whose downloads it blocks), whether it is enabled and the status of its last run.',
	},
	'orgs.denyPolicies.list': {
		riskLevel: 'read',
		description:
			"Lists the organization's package deny policies, each with its package query, whether it is enabled and the status of its last run. Paged with page (from 1) and page_size; a page shorter than page_size is the last.",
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
		description:
			'Returns an organization by slug: name, slug_perm, location, country, tagline and creation date.',
	},
	'orgs.invites.create': {
		riskLevel: 'destructive',
		description:
			'Invites a person to the organization by email (or user slug) with a role and teams; Cloudsmith emails them the invite.',
	},
	'orgs.invites.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Withdraws a pending organization invite: its link stops working and the person is not added. orgs.invites.create can invite them again.',
	},
	'orgs.invites.extend': {
		riskLevel: 'destructive',
		description:
			'Pushes back the expiry of a pending organization invite. Returns the invite.',
	},
	'orgs.invites.list': {
		riskLevel: 'read',
		description:
			"Lists the organization's pending invites: email or user, role, teams, inviter and expiry. Paged with page (from 1) and page_size; a page shorter than page_size is the last.",
	},
	'orgs.invites.resend': {
		riskLevel: 'destructive',
		description:
			'Emails a pending organization invite to the invitee again. Returns the invite.',
	},
	'orgs.invites.update': {
		riskLevel: 'destructive',
		description:
			'Changes the role a pending organization invite grants. Returns the invite.',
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
			'Deletes a license policy: packages are no longer checked against it. packages.quarantine with release true releases a package it quarantined.',
	},
	'orgs.licensePolicies.get': {
		riskLevel: 'read',
		description:
			'Returns one package license policy by its slug_perm: the SPDX licenses it flags, its package query, whether unknown licenses are allowed and whether violations are quarantined.',
	},
	'orgs.licensePolicies.list': {
		riskLevel: 'read',
		description:
			"Lists the organization's package license policies, each with its SPDX license list, package query and whether violations are quarantined. Paged with page (from 1) and page_size; a page shorter than page_size is the last.",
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
			'Lists the evaluations of a license policy, each with its status (Pending, In Progress, Complete, Cancelled or Errored), how many packages it checked and how many violated the policy. Paged with page (from 1) and page_size; a page shorter than page_size is the last.',
	},
	'orgs.licensePolicyViolations.list': {
		riskLevel: 'read',
		description:
			"Lists the organization's current license policy violations: each package, the policy it breaks and the license found. Paged with cursor and page_size: pass the cursor from the answer's next link to get the next page.",
	},
	'orgs.list': {
		riskLevel: 'read',
		description:
			'Lists the organizations you belong to: name, slug, location and creation date. Paged with page (from 1) and page_size; a page shorter than page_size is the last.',
	},
	'orgs.members.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes a member from the organization: they lose access to its repositories, and the teams and privileges it gave them.',
	},
	'orgs.members.get': {
		riskLevel: 'read',
		description:
			'Returns one member of the organization: name, email, role, teams, visibility, whether two-factor is on, when they joined and last signed in.',
	},
	'orgs.members.list': {
		riskLevel: 'read',
		description:
			"Lists the organization's members with their role, teams, visibility, two-factor status and last sign-in, filterable by is_active and a search query. Paged with page (from 1) and page_size; a page shorter than page_size is the last.",
	},
	'orgs.members.refresh': {
		riskLevel: 'destructive',
		description:
			"Replaces a member's API key with a new one: the old key stops working at once and the member must use the new one from their user settings.",
	},
	'orgs.members.update': {
		riskLevel: 'destructive',
		description:
			"Updates a member of the organization. The route takes no documented fields; orgs.members.updateRole and orgs.members.updateVisibility change a member's role and visibility.",
	},
	'orgs.members.updateRole': {
		riskLevel: 'destructive',
		description:
			"Changes a member's role in the organization (Owner, Manager, Member, Read Only), which changes what they can do in every repository. Returns the member.",
	},
	'orgs.members.updateVisibility': {
		riskLevel: 'destructive',
		description:
			"Sets whether a member is listed publicly on the organization's profile (Public or Private). Returns the member.",
	},
	'orgs.oidcDynamicMappings.get': {
		riskLevel: 'read',
		description:
			'Returns one dynamic mapping of an OpenID Connect provider: the claim value and the service account a token with that claim signs in as.',
	},
	'orgs.oidcDynamicMappings.list': {
		riskLevel: 'read',
		description:
			'Lists the dynamic mappings of an OpenID Connect provider: which claim value signs in as which service account. Paged with page (from 1) and page_size; a page shorter than page_size is the last.',
	},
	'orgs.oidcProviders.create': {
		riskLevel: 'destructive',
		description:
			'Adds an OpenID Connect provider (such as GitHub Actions) so CI jobs can sign in without a stored key: name, provider_url, the claims a token must carry, and the service accounts it may sign in as (or a mapping_claim with dynamic mappings). Returns the provider.',
	},
	'orgs.oidcProviders.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes an OpenID Connect provider and its dynamic mappings: CI jobs that sign in through it are refused from then on.',
	},
	'orgs.oidcProviders.get': {
		riskLevel: 'read',
		description:
			'Returns one OpenID Connect provider of the organization: its URL, required claims, service accounts, mapping claim and whether it is enabled.',
	},
	'orgs.oidcProviders.list': {
		riskLevel: 'read',
		description:
			"Lists the organization's OpenID Connect providers with their URL, required claims, service accounts and whether each is enabled, filterable with a search query. Paged with page (from 1) and page_size; a page shorter than page_size is the last.",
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
			"Returns the organization's SAML single sign-on settings: whether it is enabled and enforced, and the identity provider metadata (URL or inline XML).",
	},
	'orgs.samlAuthentication.update': {
		riskLevel: 'destructive',
		description:
			"Changes the organization's SAML single sign-on settings: enable or enforce it, and set the identity provider metadata (URL or inline XML). Enforcing it signs out members who don't use SSO. Returns the settings.",
	},
	'orgs.samlGroupSync.create': {
		riskLevel: 'destructive',
		description:
			'Maps a SAML group to a team: members whose identity provider attribute idp_key equals idp_value join the team with the given role at sign-in. Returns the mapping.',
	},
	'orgs.samlGroupSync.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a SAML group mapping: sign-ins through the identity provider no longer put members of that group in its team.',
	},
	'orgs.samlGroupSync.disable': {
		riskLevel: 'destructive',
		description:
			'Turns SAML group sync off for the organization; team memberships stop following the identity provider.',
	},
	'orgs.samlGroupSync.enable': {
		riskLevel: 'destructive',
		description:
			'Turns SAML group sync on: team memberships follow the SAML group mappings at each sign-in.',
	},
	'orgs.samlGroupSync.getStatus': {
		riskLevel: 'read',
		description:
			'Returns whether SAML group sync is on for the organization (team memberships follow the SAML group mappings at each sign-in).',
	},
	'orgs.samlGroupSync.list': {
		riskLevel: 'read',
		description:
			"Lists the organization's SAML group mappings: identity provider key and value, team and role. Paged with page (from 1) and page_size; a page shorter than page_size is the last.",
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
			'Deletes a service account (a bot user) of the organization; its API key stops working at once.',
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
		description:
			"Lists a team's members with their role in the team, filterable by user_kind (users or services).",
	},
	'orgs.teamMembers.replace': {
		riskLevel: 'destructive',
		description:
			'Replaces the members of a team with the given list: users left out lose the access the team gives.',
	},
	'orgs.teams.create': {
		riskLevel: 'write',
		description:
			'Creates a team in the organization: name, optional slug, description and visibility (Visible or Hidden). Returns the team.',
	},
	'orgs.teams.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a team of the organization: its members stay in the organization but lose the repository privileges the team gave them.',
	},
	'orgs.teams.get': {
		riskLevel: 'read',
		description:
			'Returns one team of the organization by slug: its name, slug_perm, description and visibility (Visible or Hidden).',
	},
	'orgs.teams.list': {
		riskLevel: 'read',
		description:
			"Lists the organization's teams with their slug, description and visibility, filterable by a member (for_user) or a search query. Paged with page (from 1) and page_size; a page shorter than page_size is the last.",
	},
	'orgs.teams.update': {
		riskLevel: 'destructive',
		description:
			'Changes the given fields of a team: name, slug, description or visibility. Returns the team.',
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
			"Lists the organization's package vulnerability policies, each with its minimum severity, package query and whether violations are quarantined. Paged with page (from 1) and page_size; a page shorter than page_size is the last.",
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
			'Lists the evaluations of a vulnerability policy, each with its status (Pending, In Progress, Complete, Cancelled or Errored), how many packages it checked and how many violated the policy. Paged with page (from 1) and page_size; a page shorter than page_size is the last.',
	},
	'orgs.vulnerabilityPolicyViolations.list': {
		riskLevel: 'read',
		description:
			"Lists the organization's current vulnerability policy violations: each package, the policy it breaks and the severity found. Paged with cursor and page_size: pass the cursor from the answer's next link to get the next page.",
	},
	'packageMetadata.create': {
		riskLevel: 'write',
		description:
			'Attaches a metadata entry to a package: content_type names the JSON schema the content must follow (metadata.validate checks it first), and content holds the data. Returns the entry.',
	},
	'packageMetadata.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes one metadata entry (such as an SBOM or provenance document) from a package. The package itself stays.',
	},
	'packageMetadata.get': {
		riskLevel: 'read',
		description:
			'Returns one metadata entry of a package: its content and content type, classification, where it came from (source kind and identity) and whether it is canonical.',
	},
	'packageMetadata.list': {
		riskLevel: 'read',
		description:
			"Lists a package's metadata entries (SBOMs, provenance, attestations), filterable by classification and source kind. Paged with page (from 1) and page_size; a page shorter than page_size is the last.",
	},
	'packageMetadata.update': {
		riskLevel: 'write',
		description:
			'Changes a metadata entry of a package: its content, content type or source identity. Returns the entry.',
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
		description:
			'Returns a package in a repository by its slug_perm: name, version, format, files and checksums, size, tags, license, sync and security scan status, download count and URLs.',
	},
	'packages.getStatus': {
		riskLevel: 'read',
		description:
			"Returns a package's processing status: whether its sync is awaiting, in progress, completed or failed, the stage, the reason, and what can be done with it now (copy, move, delete, quarantine, resync, scan).",
	},
	'packages.getVulnerabilityCounts': {
		riskLevel: 'read',
		description:
			"OSV advisory counts for a specific package. Every count is null when the package has no vulnerability summary: its format can't be scanned, or it hasn't been scanned yet.",
	},
	'packages.groups.list': {
		riskLevel: 'read',
		description:
			"Lists a repository's packages grouped by name (or by group_by: name, backend kind), with counts, sizes, downloads and the latest version, filterable with a search query. Paged with page (from 1) and page_size; a page shorter than page_size is the last.",
	},
	'packages.list': {
		riskLevel: 'read',
		description:
			"Lists a repository's packages with their version, format, files, tags, license and status, filterable with a search query (Cloudsmith's query syntax, such as `format:npm tag:latest`) and sortable. Paged with page (from 1) and page_size; a page shorter than page_size is the last.",
	},
	'packages.listDependencies': {
		riskLevel: 'read',
		description:
			'Get the list of dependencies for a package. Transitive dependencies are included where supported.',
	},
	'packages.listVulnerabilities': {
		riskLevel: 'read',
		description:
			'Lists the known vulnerabilities (OSV advisories) and malware findings for a package, with CVSS score and threat level, filterable by CVSS range, threat level, malware and vulnerability id. Paged with page (from 1) and page_size; a page shorter than page_size is the last.',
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
		description:
			'Has Cloudsmith process (synchronise) a package again, such as after a failed sync. Returns the package; packages.getStatus shows progress.',
	},
	'packages.tag': {
		riskLevel: 'destructive',
		description:
			"Adds, replaces, clears or removes a package's tags (action add, replace, clear or remove with tags); is_immutable makes the tags fixed. Returns the package.",
	},
	'packages.updateLicense': {
		riskLevel: 'write',
		description:
			"Sets a package's license: an SPDX identifier (spdx_license), or a custom license_url and license_notes, and whether to override the detected one. Returns the package.",
	},
	'packages.upload.alpine': {
		riskLevel: 'destructive',
		description:
			"Creates a Alpine package in a repository from a file uploaded first: files.create returns an upload URL and an identifier, the file is PUT or POSTed there, and that identifier is this call's package_file. Optional tags and release notes; republish replaces a package with the same version. Cloudsmith then processes (synchronises) the package: packages.getStatus shows progress. Returns the package.",
	},
	'packages.upload.cargo': {
		riskLevel: 'destructive',
		description:
			"Creates a Cargo package in a repository from a file uploaded first: files.create returns an upload URL and an identifier, the file is PUT or POSTed there, and that identifier is this call's package_file. Optional tags and release notes; republish replaces a package with the same version. Cloudsmith then processes (synchronises) the package: packages.getStatus shows progress. Returns the package.",
	},
	'packages.upload.cocoapods': {
		riskLevel: 'destructive',
		description:
			"Creates a CocoaPods package in a repository from a file uploaded first: files.create returns an upload URL and an identifier, the file is PUT or POSTed there, and that identifier is this call's package_file. Optional tags and release notes; republish replaces a package with the same version. Cloudsmith then processes (synchronises) the package: packages.getStatus shows progress. Returns the package.",
	},
	'packages.upload.composer': {
		riskLevel: 'destructive',
		description:
			"Creates a Composer package in a repository from a file uploaded first: files.create returns an upload URL and an identifier, the file is PUT or POSTed there, and that identifier is this call's package_file. Optional tags and release notes; republish replaces a package with the same version. Cloudsmith then processes (synchronises) the package: packages.getStatus shows progress. Returns the package.",
	},
	'packages.upload.conan': {
		riskLevel: 'destructive',
		description:
			"Creates a Conan package in a repository from a file uploaded first: files.create returns an upload URL and an identifier, the file is PUT or POSTed there, and that identifier is this call's package_file. Optional tags and release notes; republish replaces a package with the same version. Cloudsmith then processes (synchronises) the package: packages.getStatus shows progress. Returns the package.",
	},
	'packages.upload.conda': {
		riskLevel: 'destructive',
		description:
			"Creates a Conda package in a repository from a file uploaded first: files.create returns an upload URL and an identifier, the file is PUT or POSTed there, and that identifier is this call's package_file. Optional tags and release notes; republish replaces a package with the same version. Cloudsmith then processes (synchronises) the package: packages.getStatus shows progress. Returns the package.",
	},
	'packages.upload.cran': {
		riskLevel: 'destructive',
		description:
			"Creates a CRAN package in a repository from a file uploaded first: files.create returns an upload URL and an identifier, the file is PUT or POSTed there, and that identifier is this call's package_file. Optional tags and release notes; republish replaces a package with the same version. Cloudsmith then processes (synchronises) the package: packages.getStatus shows progress. Returns the package.",
	},
	'packages.upload.dart': {
		riskLevel: 'destructive',
		description:
			"Creates a Dart package in a repository from a file uploaded first: files.create returns an upload URL and an identifier, the file is PUT or POSTed there, and that identifier is this call's package_file. Optional tags and release notes; republish replaces a package with the same version. Cloudsmith then processes (synchronises) the package: packages.getStatus shows progress. Returns the package.",
	},
	'packages.upload.deb': {
		riskLevel: 'destructive',
		description:
			"Creates a Debian package in a repository from a file uploaded first: files.create returns an upload URL and an identifier, the file is PUT or POSTed there, and that identifier is this call's package_file. Optional tags and release notes; republish replaces a package with the same version. Cloudsmith then processes (synchronises) the package: packages.getStatus shows progress. Returns the package.",
	},
	'packages.upload.docker': {
		riskLevel: 'destructive',
		description:
			"Creates a Docker package in a repository from a file uploaded first: files.create returns an upload URL and an identifier, the file is PUT or POSTed there, and that identifier is this call's package_file. Optional tags and release notes; republish replaces a package with the same version. Cloudsmith then processes (synchronises) the package: packages.getStatus shows progress. Returns the package.",
	},
	'packages.upload.generic': {
		riskLevel: 'destructive',
		description:
			"Creates a Generic package in a repository from a file uploaded first: files.create returns an upload URL and an identifier, the file is PUT or POSTed there, and that identifier is this call's package_file. Optional tags and release notes; republish replaces a package with the same version. Cloudsmith then processes (synchronises) the package: packages.getStatus shows progress. Returns the package.",
	},
	'packages.upload.go': {
		riskLevel: 'destructive',
		description:
			"Creates a Go package in a repository from a file uploaded first: files.create returns an upload URL and an identifier, the file is PUT or POSTed there, and that identifier is this call's package_file. Optional tags and release notes; republish replaces a package with the same version. Cloudsmith then processes (synchronises) the package: packages.getStatus shows progress. Returns the package.",
	},
	'packages.upload.helm': {
		riskLevel: 'destructive',
		description:
			"Creates a Helm package in a repository from a file uploaded first: files.create returns an upload URL and an identifier, the file is PUT or POSTed there, and that identifier is this call's package_file. Optional tags and release notes; republish replaces a package with the same version. Cloudsmith then processes (synchronises) the package: packages.getStatus shows progress. Returns the package.",
	},
	'packages.upload.hex': {
		riskLevel: 'destructive',
		description:
			"Creates a Hex package in a repository from a file uploaded first: files.create returns an upload URL and an identifier, the file is PUT or POSTed there, and that identifier is this call's package_file. Optional tags and release notes; republish replaces a package with the same version. Cloudsmith then processes (synchronises) the package: packages.getStatus shows progress. Returns the package.",
	},
	'packages.upload.huggingface': {
		riskLevel: 'destructive',
		description:
			"Creates a Hugging Face package in a repository from a file uploaded first: files.create returns an upload URL and an identifier, the file is PUT or POSTed there, and that identifier is this call's package_file. Optional tags and release notes; republish replaces a package with the same version. Cloudsmith then processes (synchronises) the package: packages.getStatus shows progress. Returns the package.",
	},
	'packages.upload.luarocks': {
		riskLevel: 'destructive',
		description:
			"Creates a LuaRocks package in a repository from a file uploaded first: files.create returns an upload URL and an identifier, the file is PUT or POSTed there, and that identifier is this call's package_file. Optional tags and release notes; republish replaces a package with the same version. Cloudsmith then processes (synchronises) the package: packages.getStatus shows progress. Returns the package.",
	},
	'packages.upload.maven': {
		riskLevel: 'destructive',
		description:
			"Creates a Maven package in a repository from a file uploaded first: files.create returns an upload URL and an identifier, the file is PUT or POSTed there, and that identifier is this call's package_file. Optional tags and release notes; republish replaces a package with the same version. Cloudsmith then processes (synchronises) the package: packages.getStatus shows progress. Returns the package.",
	},
	'packages.upload.mcp': {
		riskLevel: 'destructive',
		description:
			"Creates a MCP package in a repository from a file uploaded first: files.create returns an upload URL and an identifier, the file is PUT or POSTed there, and that identifier is this call's package_file. Optional tags and release notes; republish replaces a package with the same version. Cloudsmith then processes (synchronises) the package: packages.getStatus shows progress. Returns the package.",
	},
	'packages.upload.nix': {
		riskLevel: 'destructive',
		description:
			"Creates a Nix package in a repository from a file uploaded first: files.create returns an upload URL and an identifier, the file is PUT or POSTed there, and that identifier is this call's package_file. Optional tags and release notes; republish replaces a package with the same version. Cloudsmith then processes (synchronises) the package: packages.getStatus shows progress. Returns the package.",
	},
	'packages.upload.npm': {
		riskLevel: 'destructive',
		description:
			"Creates a npm package in a repository from a file uploaded first: files.create returns an upload URL and an identifier, the file is PUT or POSTed there, and that identifier is this call's package_file. Optional tags and release notes; republish replaces a package with the same version. Cloudsmith then processes (synchronises) the package: packages.getStatus shows progress. Returns the package.",
	},
	'packages.upload.nuget': {
		riskLevel: 'destructive',
		description:
			"Creates a NuGet package in a repository from a file uploaded first: files.create returns an upload URL and an identifier, the file is PUT or POSTed there, and that identifier is this call's package_file. Optional tags and release notes; republish replaces a package with the same version. Cloudsmith then processes (synchronises) the package: packages.getStatus shows progress. Returns the package.",
	},
	'packages.upload.p2': {
		riskLevel: 'destructive',
		description:
			"Creates a P2 package in a repository from a file uploaded first: files.create returns an upload URL and an identifier, the file is PUT or POSTed there, and that identifier is this call's package_file. Optional tags and release notes; republish replaces a package with the same version. Cloudsmith then processes (synchronises) the package: packages.getStatus shows progress. Returns the package.",
	},
	'packages.upload.python': {
		riskLevel: 'destructive',
		description:
			"Creates a Python package in a repository from a file uploaded first: files.create returns an upload URL and an identifier, the file is PUT or POSTed there, and that identifier is this call's package_file. Optional tags and release notes; republish replaces a package with the same version. Cloudsmith then processes (synchronises) the package: packages.getStatus shows progress. Returns the package.",
	},
	'packages.upload.raw': {
		riskLevel: 'destructive',
		description:
			"Creates a Raw package in a repository from a file uploaded first: files.create returns an upload URL and an identifier, the file is PUT or POSTed there, and that identifier is this call's package_file. Optional tags and release notes; republish replaces a package with the same version. Cloudsmith then processes (synchronises) the package: packages.getStatus shows progress. Returns the package.",
	},
	'packages.upload.rpm': {
		riskLevel: 'destructive',
		description:
			"Creates a RPM package in a repository from a file uploaded first: files.create returns an upload URL and an identifier, the file is PUT or POSTed there, and that identifier is this call's package_file. Optional tags and release notes; republish replaces a package with the same version. Cloudsmith then processes (synchronises) the package: packages.getStatus shows progress. Returns the package.",
	},
	'packages.upload.ruby': {
		riskLevel: 'destructive',
		description:
			"Creates a Ruby package in a repository from a file uploaded first: files.create returns an upload URL and an identifier, the file is PUT or POSTed there, and that identifier is this call's package_file. Optional tags and release notes; republish replaces a package with the same version. Cloudsmith then processes (synchronises) the package: packages.getStatus shows progress. Returns the package.",
	},
	'packages.upload.skills': {
		riskLevel: 'destructive',
		description:
			"Creates a AI Skills package in a repository from a file uploaded first: files.create returns an upload URL and an identifier, the file is PUT or POSTed there, and that identifier is this call's package_file. Optional tags and release notes; republish replaces a package with the same version. Cloudsmith then processes (synchronises) the package: packages.getStatus shows progress. Returns the package.",
	},
	'packages.upload.swift': {
		riskLevel: 'destructive',
		description:
			"Creates a Swift package in a repository from a file uploaded first: files.create returns an upload URL and an identifier, the file is PUT or POSTed there, and that identifier is this call's package_file. Optional tags and release notes; republish replaces a package with the same version. Cloudsmith then processes (synchronises) the package: packages.getStatus shows progress. Returns the package.",
	},
	'packages.upload.terraform': {
		riskLevel: 'destructive',
		description:
			"Creates a Terraform package in a repository from a file uploaded first: files.create returns an upload URL and an identifier, the file is PUT or POSTed there, and that identifier is this call's package_file. Optional tags and release notes; republish replaces a package with the same version. Cloudsmith then processes (synchronises) the package: packages.getStatus shows progress. Returns the package.",
	},
	'packages.upload.vagrant': {
		riskLevel: 'destructive',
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
			'Deletes an action from a policy: when the policy matches a package from then on, it no longer takes that action.',
	},
	'policies.actions.get': {
		riskLevel: 'read',
		description:
			'Returns one action of a policy by its slug_perm: its type, precedence and settings (such as the tags it adds or the package state it sets).',
	},
	'policies.actions.list': {
		riskLevel: 'read',
		description:
			'Lists the actions of a policy (block, set package state, add or remove tags), each with its precedence. Paged with page (from 1) and page_size; a page shorter than page_size is the last.',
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
			'Lists policy decision logs created after created_after (or after_id, the exclusive lower bound for incremental reads): for each evaluation, the policy, the package and whether the policy matched. Paged with page (from 1) and page_size; a page shorter than page_size is the last.',
	},
	'policies.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a policy and its actions: packages are no longer evaluated against it from then on.',
	},
	'policies.get': {
		riskLevel: 'read',
		description:
			'Returns one policy of the workspace with its Rego source, precedence, whether it is enabled and terminal, and its version.',
	},
	'policies.list': {
		riskLevel: 'read',
		description:
			"Lists the workspace's policies (Rego rules evaluated against packages, such as on upload), with their precedence and whether they are enabled. Paged with page (from 1) and page_size; a page shorter than page_size is the last.",
	},
	'policies.replace': {
		riskLevel: 'destructive',
		description:
			'Replaces a policy (PUT): name and Rego source are sent again, and optional fields left out go back to their defaults. policies.update changes only the fields given.',
	},
	'policies.simulate': {
		riskLevel: 'read',
		description:
			"Runs a policy against the workspace's packages (or those matching package_query_string) without taking its actions, and answers a preview decision log per package: what the policy saw and what it would do. Create the policy disabled first to try it safely. Paged with page (from 1) and page_size; a page shorter than page_size is the last.",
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
		description:
			"Returns the workspace's current usage against its plan: storage and bandwidth used, plan limits and the percentage used of each.",
	},
	'quota.getHistory': {
		riskLevel: 'read',
		description:
			"Returns the workspace's usage history: storage and bandwidth per day over the plan period.",
	},
	'quota.getOpenSource': {
		riskLevel: 'read',
		description:
			'Returns the open-source quota usage of the workspace (open-source repositories have their own limits): storage and bandwidth used against them.',
	},
	'quota.getOpenSourceHistory': {
		riskLevel: 'read',
		description:
			"Returns the workspace's open-source quota history: storage and bandwidth used per day against the open-source limits.",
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
			"Lists soft-deleted packages in the workspace's recycle bin (deleted packages stay there for a while before they are removed for good), filterable by repository. Paged with page (from 1) and page_size; a page shorter than page_size is the last.",
	},
	'repos.connected.create': {
		riskLevel: 'destructive',
		description:
			'Connects another repository to this one (target_repository, with a priority among upstreams and whether it is active), so this repository serves its packages too. Returns the connection.',
	},
	'repos.connected.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Disconnects a connected repository: its packages are no longer served through this one. The other repository is not changed.',
	},
	'repos.connected.get': {
		riskLevel: 'read',
		description:
			'Returns one connected repository of this repository: the target, priority, whether it is active and why it was disabled.',
	},
	'repos.connected.list': {
		riskLevel: 'read',
		description:
			'Lists the repositories connected to this one, with their target, priority and whether each is active. Paged with page (from 1) and page_size; a page shorter than page_size is the last.',
	},
	'repos.connected.replace': {
		riskLevel: 'destructive',
		description:
			"Replaces a connected repository's settings (PUT): target_repository, priority and whether it is active. repos.connected.update changes only the fields given.",
	},
	'repos.connected.update': {
		riskLevel: 'destructive',
		description:
			'Changes the given settings of a connected repository: target, priority or whether it is active.',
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
		description:
			"Returns the repository's active ECDSA signing key: its public key, fingerprint, creation date and whether it is the default.",
	},
	'repos.ecdsaKey.regenerate': {
		riskLevel: 'destructive',
		description:
			'Makes a new ECDSA signing key for the repository and makes it active; clients must trust the new public key to verify packages signed from then on. Returns the key.',
	},
	'repos.ecdsaKey.set': {
		riskLevel: 'destructive',
		description:
			"Sets the repository's ECDSA signing key from a private key you give (and its passphrase), replacing the active one. Returns the key.",
	},
	'repos.ed25519Key.get': {
		riskLevel: 'read',
		description:
			"Returns the repository's active Ed25519 signing key: its public key, fingerprint, creation date and whether it is the default.",
	},
	'repos.ed25519Key.regenerate': {
		riskLevel: 'destructive',
		description:
			'Makes a new Ed25519 signing key for the repository and makes it active; clients must trust the new public key to verify packages signed from then on. Returns the key.',
	},
	'repos.ed25519Key.set': {
		riskLevel: 'destructive',
		description:
			"Sets the repository's Ed25519 signing key from a private key you give (and its passphrase), replacing the active one. Returns the key.",
	},
	'repos.geoip.disable': {
		riskLevel: 'destructive',
		description:
			'Turns GeoIP rules off for a repository: downloads are allowed from anywhere again. The rules are kept for repos.geoip.enable.',
	},
	'repos.geoip.enable': {
		riskLevel: 'destructive',
		description:
			'Turns GeoIP rules on for a repository: downloads follow its allow and deny lists of CIDR ranges and country codes.',
	},
	'repos.geoip.get': {
		riskLevel: 'read',
		description:
			"Returns a repository's GeoIP rules: the CIDR ranges and country codes allowed and denied. repos.geoip.getStatus says whether they are on.",
	},
	'repos.geoip.getStatus': {
		riskLevel: 'read',
		description:
			'Returns whether GeoIP rules are on for a repository. repos.geoip.get returns the rules themselves.',
	},
	'repos.geoip.replace': {
		riskLevel: 'destructive',
		description:
			"Replaces a repository's GeoIP rules (PUT): the allowed and denied CIDR ranges and country codes, all sent again. Returns the rules.",
	},
	'repos.geoip.test': {
		riskLevel: 'read',
		description:
			"Checks a list of IP addresses against the repository's current GeoIP rules and answers whether each would be allowed. Changes nothing.",
	},
	'repos.geoip.update': {
		riskLevel: 'destructive',
		description:
			'Changes the given GeoIP rules of a repository: the CIDR ranges or the country codes. Returns the rules.',
	},
	'repos.get': {
		riskLevel: 'read',
		description:
			'Returns one repository by its workspace and slug: name, type (public, private or open source), description, storage region, signing keys, privileges and package and download counts.',
	},
	'repos.gpgKey.get': {
		riskLevel: 'read',
		description:
			"Returns the repository's active GPG signing key: its public key, fingerprint, creation date and whether it is the default.",
	},
	'repos.gpgKey.regenerate': {
		riskLevel: 'destructive',
		description:
			'Makes a new GPG signing key for the repository and makes it active; clients must trust the new public key to verify packages signed from then on. Returns the key.',
	},
	'repos.gpgKey.set': {
		riskLevel: 'destructive',
		description:
			"Sets the repository's GPG signing key from a private key you give (and its passphrase), replacing the active one. Returns the key.",
	},
	'repos.list': {
		riskLevel: 'read',
		description:
			"Lists every repository the API key's user can see, across workspaces. repos.listForWorkspace lists one workspace's repositories. Paged with page (from 1) and page_size; a page shorter than page_size is the last.",
	},
	'repos.listForWorkspace': {
		riskLevel: 'read',
		description:
			'Lists the repositories in a workspace with their settings (visibility, storage region, privileges, retention, signing), filterable with a search query and sortable. Paged with page (from 1) and page_size; a page shorter than page_size is the last.',
	},
	'repos.privileges.list': {
		riskLevel: 'read',
		description:
			'Lists the privileges set explicitly on a repository: which users, teams and services can Read, Write or Admin it. Paged with page (from 1) and page_size; a page shorter than page_size is the last.',
	},
	'repos.privileges.replace': {
		riskLevel: 'destructive',
		description:
			'Replaces every explicit privilege on a repository with the list given (users, teams or services, each Read, Write or Admin). Anyone left out loses the access it gave.',
	},
	'repos.privileges.update': {
		riskLevel: 'destructive',
		description:
			'Adds or changes explicit privileges on a repository (users, teams or services, each Read, Write or Admin); the others stay.',
	},
	'repos.retention.get': {
		riskLevel: 'read',
		description:
			"Returns a repository's retention rules: whether retention is on, the count, days and size limits, and how packages are grouped for them (by name, format, package type) and which packages they cover.",
	},
	'repos.retention.update': {
		riskLevel: 'destructive',
		description:
			'Changes the retention rules of a repository: when retention_enabled is true, Cloudsmith deletes packages beyond the count, age (days) or size limits, grouped by name, format or package type and limited by a package query.',
	},
	'repos.rsaKey.get': {
		riskLevel: 'read',
		description:
			"Returns the repository's active RSA signing key: its public key, fingerprint, creation date and whether it is the default.",
	},
	'repos.rsaKey.regenerate': {
		riskLevel: 'destructive',
		description:
			'Makes a new RSA signing key for the repository and makes it active; clients must trust the new public key to verify packages signed from then on. Returns the key.',
	},
	'repos.rsaKey.set': {
		riskLevel: 'destructive',
		description:
			"Sets the repository's RSA signing key from a private key you give (and its passphrase), replacing the active one. Returns the key.",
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
			"Returns the repository's active X.509 ECDSA signing certificate and chain with their fingerprints and issuing status.",
	},
	'repos.x509RsaCertificate.get': {
		riskLevel: 'read',
		description:
			"Returns the repository's active X.509 RSA signing certificate and chain with their fingerprints and issuing status.",
	},
	'status.check': {
		riskLevel: 'read',
		description:
			'Checks that the API answers: returns a short status message and version. Needs no particular permission.',
	},
	'storageRegions.get': {
		riskLevel: 'read',
		description:
			"Returns one storage region Cloudsmith offers (label and slug), by slug, such as a repository's storage_region.",
	},
	'storageRegions.list': {
		riskLevel: 'read',
		description:
			"Lists the storage regions Cloudsmith offers (label and slug), for a repository's storage_region.",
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
			'Lists the Alpine upstreams of a repository: each upstream is a remote Alpine source Cloudsmith proxies or caches packages from. Answers include the custom request headers (extra_header_1/2 with extra_value_1/2, such as an Authorization value) in clear; auth_secret is never returned. Paged with page (from 1) and page_size; a page shorter than page_size is the last.',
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
			'Lists the Cargo upstreams of a repository: each upstream is a remote Cargo source Cloudsmith proxies or caches packages from. Answers include the custom request headers (extra_header_1/2 with extra_value_1/2, such as an Authorization value) in clear; auth_secret is never returned. Paged with page (from 1) and page_size; a page shorter than page_size is the last.',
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
			'Lists the Composer upstreams of a repository: each upstream is a remote Composer source Cloudsmith proxies or caches packages from. Answers include the custom request headers (extra_header_1/2 with extra_value_1/2, such as an Authorization value) in clear; auth_secret is never returned. Paged with page (from 1) and page_size; a page shorter than page_size is the last.',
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
			'Lists the Conda upstreams of a repository: each upstream is a remote Conda source Cloudsmith proxies or caches packages from. Answers include the custom request headers (extra_header_1/2 with extra_value_1/2, such as an Authorization value) in clear; auth_secret is never returned. Paged with page (from 1) and page_size; a page shorter than page_size is the last.',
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
			'Lists the CRAN upstreams of a repository: each upstream is a remote CRAN source Cloudsmith proxies or caches packages from. Answers include the custom request headers (extra_header_1/2 with extra_value_1/2, such as an Authorization value) in clear; auth_secret is never returned. Paged with page (from 1) and page_size; a page shorter than page_size is the last.',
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
			'Lists the Dart upstreams of a repository: each upstream is a remote Dart source Cloudsmith proxies or caches packages from. Answers include the custom request headers (extra_header_1/2 with extra_value_1/2, such as an Authorization value) in clear; auth_secret is never returned. Paged with page (from 1) and page_size; a page shorter than page_size is the last.',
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
			'Lists the Debian upstreams of a repository: each upstream is a remote Debian source Cloudsmith proxies or caches packages from. Answers include the custom request headers (extra_header_1/2 with extra_value_1/2, such as an Authorization value) in clear; auth_secret is never returned. Paged with page (from 1) and page_size; a page shorter than page_size is the last.',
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
			'Lists the Docker upstreams of a repository: each upstream is a remote Docker source Cloudsmith proxies or caches packages from. Answers include the custom request headers (extra_header_1/2 with extra_value_1/2, such as an Authorization value) in clear; auth_secret is never returned. Paged with page (from 1) and page_size; a page shorter than page_size is the last.',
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
			'Lists the Generic upstreams of a repository: each upstream is a remote Generic source Cloudsmith proxies or caches packages from. Answers include the custom request headers (extra_header_1/2 with extra_value_1/2, such as an Authorization value) in clear; auth_secret is never returned. Paged with page (from 1) and page_size; a page shorter than page_size is the last.',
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
			'Lists the Go upstreams of a repository: each upstream is a remote Go source Cloudsmith proxies or caches packages from. Answers include the custom request headers (extra_header_1/2 with extra_value_1/2, such as an Authorization value) in clear; auth_secret is never returned. Paged with page (from 1) and page_size; a page shorter than page_size is the last.',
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
			'Lists the Helm upstreams of a repository: each upstream is a remote Helm source Cloudsmith proxies or caches packages from. Answers include the custom request headers (extra_header_1/2 with extra_value_1/2, such as an Authorization value) in clear; auth_secret is never returned. Paged with page (from 1) and page_size; a page shorter than page_size is the last.',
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
			'Lists the Hex upstreams of a repository: each upstream is a remote Hex source Cloudsmith proxies or caches packages from. Answers include the custom request headers (extra_header_1/2 with extra_value_1/2, such as an Authorization value) in clear; auth_secret is never returned. Paged with page (from 1) and page_size; a page shorter than page_size is the last.',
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
			'Lists the Hugging Face upstreams of a repository: each upstream is a remote Hugging Face source Cloudsmith proxies or caches packages from. Answers include the custom request headers (extra_header_1/2 with extra_value_1/2, such as an Authorization value) in clear; auth_secret is never returned. Paged with page (from 1) and page_size; a page shorter than page_size is the last.',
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
			'Lists the Maven upstreams of a repository: each upstream is a remote Maven source Cloudsmith proxies or caches packages from. Answers include the custom request headers (extra_header_1/2 with extra_value_1/2, such as an Authorization value) in clear; auth_secret is never returned. Paged with page (from 1) and page_size; a page shorter than page_size is the last.',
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
			'Lists the Nix upstreams of a repository: each upstream is a remote Nix source Cloudsmith proxies or caches packages from. Answers include the custom request headers (extra_header_1/2 with extra_value_1/2, such as an Authorization value) in clear; auth_secret is never returned. Paged with page (from 1) and page_size; a page shorter than page_size is the last.',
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
			'Lists the npm upstreams of a repository: each upstream is a remote npm source Cloudsmith proxies or caches packages from. Answers include the custom request headers (extra_header_1/2 with extra_value_1/2, such as an Authorization value) in clear; auth_secret is never returned. Paged with page (from 1) and page_size; a page shorter than page_size is the last.',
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
			'Lists the NuGet upstreams of a repository: each upstream is a remote NuGet source Cloudsmith proxies or caches packages from. Answers include the custom request headers (extra_header_1/2 with extra_value_1/2, such as an Authorization value) in clear; auth_secret is never returned. Paged with page (from 1) and page_size; a page shorter than page_size is the last.',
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
			'Lists the Python upstreams of a repository: each upstream is a remote Python source Cloudsmith proxies or caches packages from. Answers include the custom request headers (extra_header_1/2 with extra_value_1/2, such as an Authorization value) in clear; auth_secret is never returned. Paged with page (from 1) and page_size; a page shorter than page_size is the last.',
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
			'Lists the RPM upstreams of a repository: each upstream is a remote RPM source Cloudsmith proxies or caches packages from. Answers include the custom request headers (extra_header_1/2 with extra_value_1/2, such as an Authorization value) in clear; auth_secret is never returned. Paged with page (from 1) and page_size; a page shorter than page_size is the last.',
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
			'Lists the Ruby upstreams of a repository: each upstream is a remote Ruby source Cloudsmith proxies or caches packages from. Answers include the custom request headers (extra_header_1/2 with extra_value_1/2, such as an Authorization value) in clear; auth_secret is never returned. Paged with page (from 1) and page_size; a page shorter than page_size is the last.',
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
			'Lists the AI Skills upstreams of a repository: each upstream is a remote AI Skills source Cloudsmith proxies or caches packages from. Answers include the custom request headers (extra_header_1/2 with extra_value_1/2, such as an Authorization value) in clear; auth_secret is never returned. Paged with page (from 1) and page_size; a page shorter than page_size is the last.',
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
			'Lists the Swift upstreams of a repository: each upstream is a remote Swift source Cloudsmith proxies or caches packages from. Answers include the custom request headers (extra_header_1/2 with extra_value_1/2, such as an Authorization value) in clear; auth_secret is never returned. Paged with page (from 1) and page_size; a page shorter than page_size is the last.',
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
			"Lists the current user's API keys: slug_perm, when each was created and the key masked to its last characters. Paged with page (from 1) and page_size; a page shorter than page_size is the last.",
	},
	'user.apiKeys.refresh': {
		riskLevel: 'destructive',
		description:
			"Replaces one of the current user's API keys with a new one: the old key stops working, including for this plugin if it is the key in use. Returns the new key.",
	},
	'user.get': {
		riskLevel: 'read',
		description:
			'Returns the user the API key belongs to: name, email, slug and profile URL, and whether the call was authenticated.',
	},
	'user.getProfile': {
		riskLevel: 'read',
		description:
			"Returns a user's public profile by slug: name, company, job title, tagline, URL and join date.",
	},
	'vulnerablePackages.listForRepo': {
		riskLevel: 'read',
		description:
			'Lists the packages in a repository with known vulnerabilities (OSV advisories) or malware, filterable by threat level, malware and vulnerability id. Paged with page (from 1) and page_size; a page shorter than page_size is the last.',
	},
	'vulnerablePackages.listForWorkspace': {
		riskLevel: 'read',
		description:
			'Lists the packages in the workspace with known vulnerabilities (OSV advisories) or malware, filterable by threat level, malware and vulnerability id. Paged with page (from 1) and page_size; a page shorter than page_size is the last.',
	},
	'webhooks.create': {
		riskLevel: 'destructive',
		description:
			"Creates a webhook in a repository: target_url, the events to send (ping and package events such as package.created, package.synced, package.deleted), the payload format (request_body_format 0 = JSON object, the format the plugin's webhooks read) and templates (send [] for none). The plugin sends the connected account's stored webhook signature (webhook_signature) as the signature key, so the key never passes through the agent: Cloudsmith signs each delivery with it (X-Cloudsmith-Signature, an HMAC-SHA1 hex digest of the body) and the plugin's webhooks verify it. Fails when the account has no webhook signature stored. Returns the webhook.",
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a webhook from a repository: Cloudsmith stops sending its events at once. The signature key stored on the account stays.',
	},
	'webhooks.get': {
		riskLevel: 'read',
		description:
			'Returns one webhook of a repository by its slug_perm: target URL in full, subscribed events, payload format and templates, package query, whether it is active and the last response Cloudsmith got. The signature key and secret header value are never returned.',
	},
	'webhooks.list': {
		riskLevel: 'read',
		description:
			"Lists a repository's webhooks, each with its target URL in full, subscribed events, payload format and last response. The signature key and secret header value are never returned. Paged with page (from 1) and page_size; a page shorter than page_size is the last.",
	},
	'webhooks.update': {
		riskLevel: 'destructive',
		description:
			"Changes the given fields of a webhook: target URL, events, payload format and templates, package query, secret header and value, SSL verification or whether it is active. When the account has a webhook signature stored, the plugin also sets the webhook's signature key to it, so its deliveries verify.",
	},
	'workspaces.listDomains': {
		riskLevel: 'read',
		description:
			"Lists the domains a workspace can serve packages from, in preference order: repository domains, then workspace domains, then Cloudsmith's shared ones. For a client setup, pass repository and domain_type and take the first. Seeing a domain does not grant access to a repository. Paged with page (from 1) and page_size; a page shorter than page_size is the last.",
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof cloudsmithEndpointsNested
>;
