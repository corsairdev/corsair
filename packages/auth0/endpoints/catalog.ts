// Generated with endpoints/operation-types.ts from Auth0's OpenAPI spec:
// one entry per operation in auth0-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { auth0SchemaEntry } from './openapi-schema';
import { createAuth0Operation as op } from './operations';

export const auth0EndpointsNested = {
	actions: {
		create: op('actions.create'),
		delete: op('actions.delete'),
		deploy: op('actions.deploy'),
		executions: {
			get: op('actions.executions.get'),
		},
		get: op('actions.get'),
		list: op('actions.list'),
		modules: {
			create: op('actions.modules.create'),
			delete: op('actions.modules.delete'),
			get: op('actions.modules.get'),
			getActionModuleActions: op('actions.modules.getActionModuleActions'),
			getActionModules: op('actions.modules.getActionModules'),
			rollback: op('actions.modules.rollback'),
			update: op('actions.modules.update'),
			versions: {
				create: op('actions.modules.versions.create'),
				get: op('actions.modules.versions.get'),
				list: op('actions.modules.versions.list'),
			},
		},
		test: op('actions.test'),
		triggers: {
			bindings: {
				list: op('actions.triggers.bindings.list'),
				update: op('actions.triggers.bindings.update'),
			},
			get: op('actions.triggers.get'),
		},
		update: op('actions.update'),
		versions: {
			deploy: op('actions.versions.deploy'),
			get: op('actions.versions.get'),
			list: op('actions.versions.list'),
		},
	},
	agents: {
		create: op('agents.create'),
		delete: op('agents.delete'),
		get: op('agents.get'),
		list: op('agents.list'),
		update: op('agents.update'),
	},
	anomaly: {
		blocks: {
			ips: {
				delete: op('anomaly.blocks.ips.delete'),
				get: op('anomaly.blocks.ips.get'),
			},
		},
	},
	attackProtection: {
		botDetection: {
			get: op('attackProtection.botDetection.get'),
			update: op('attackProtection.botDetection.update'),
		},
		breachedPasswordDetection: {
			get: op('attackProtection.breachedPasswordDetection.get'),
			update: op('attackProtection.breachedPasswordDetection.update'),
		},
		bruteForceProtection: {
			get: op('attackProtection.bruteForceProtection.get'),
			update: op('attackProtection.bruteForceProtection.update'),
		},
		captcha: {
			get: op('attackProtection.captcha.get'),
			update: op('attackProtection.captcha.update'),
		},
		phoneProviderProtection: {
			get: op('attackProtection.phoneProviderProtection.get'),
			update: op('attackProtection.phoneProviderProtection.update'),
		},
		suspiciousIpThrottling: {
			get: op('attackProtection.suspiciousIpThrottling.get'),
			update: op('attackProtection.suspiciousIpThrottling.update'),
		},
	},
	branding: {
		list: op('branding.list'),
		phone: {
			providers: {
				create: op('branding.phone.providers.create'),
				delete: op('branding.phone.providers.delete'),
				getBrandingPhoneProviders: op(
					'branding.phone.providers.getBrandingPhoneProviders',
				),
				getPhoneProvider: op('branding.phone.providers.getPhoneProvider'),
				try: op('branding.phone.providers.try'),
				update: op('branding.phone.providers.update'),
			},
			templates: {
				create: op('branding.phone.templates.create'),
				delete: op('branding.phone.templates.delete'),
				getPhoneTemplate: op('branding.phone.templates.getPhoneTemplate'),
				getPhoneTemplates: op('branding.phone.templates.getPhoneTemplates'),
				reset: {
					update: op('branding.phone.templates.reset.update'),
				},
				try: op('branding.phone.templates.try'),
				update: op('branding.phone.templates.update'),
			},
		},
		templates: {
			universalLogin: {
				delete: op('branding.templates.universalLogin.delete'),
				get: op('branding.templates.universalLogin.get'),
				replace: op('branding.templates.universalLogin.replace'),
			},
		},
		themes: {
			create: op('branding.themes.create'),
			default: {
				get: op('branding.themes.default.get'),
			},
			delete: op('branding.themes.delete'),
			get: op('branding.themes.get'),
			update: op('branding.themes.update'),
		},
		update: op('branding.update'),
	},
	clientGrants: {
		create: op('clientGrants.create'),
		delete: op('clientGrants.delete'),
		get: op('clientGrants.get'),
		list: op('clientGrants.list'),
		organizations: {
			list: op('clientGrants.organizations.list'),
		},
		search: op('clientGrants.search'),
		update: op('clientGrants.update'),
	},
	clientProfiles: {
		create: op('clientProfiles.create'),
		delete: op('clientProfiles.delete'),
		get: op('clientProfiles.get'),
		list: op('clientProfiles.list'),
		update: op('clientProfiles.update'),
	},
	clients: {
		cimd: {
			preview: {
				create: op('clients.cimd.preview.create'),
			},
			register: {
				create: op('clients.cimd.register.create'),
			},
		},
		connections: {
			list: op('clients.connections.list'),
		},
		create: op('clients.create'),
		credentials: {
			create: op('clients.credentials.create'),
			delete: op('clients.credentials.delete'),
			getCredentials: op('clients.credentials.getCredentials'),
			getCredentialsByCredentialId: op(
				'clients.credentials.getCredentialsByCredentialId',
			),
			update: op('clients.credentials.update'),
		},
		delete: op('clients.delete'),
		get: op('clients.get'),
		list: op('clients.list'),
		rotateSecret: op('clients.rotateSecret'),
		search: op('clients.search'),
		update: op('clients.update'),
	},
	connectionProfiles: {
		create: op('connectionProfiles.create'),
		delete: op('connectionProfiles.delete'),
		get: op('connectionProfiles.get'),
		list: op('connectionProfiles.list'),
		templates: {
			getConnectionProfileTemplate: op(
				'connectionProfiles.templates.getConnectionProfileTemplate',
			),
			getConnectionProfileTemplates: op(
				'connectionProfiles.templates.getConnectionProfileTemplates',
			),
		},
		update: op('connectionProfiles.update'),
	},
	connections: {
		clients: {
			list: op('connections.clients.list'),
			update: op('connections.clients.update'),
		},
		create: op('connections.create'),
		delete: op('connections.delete'),
		directoryProvisioning: {
			create: op('connections.directoryProvisioning.create'),
			defaultMapping: {
				get: op('connections.directoryProvisioning.defaultMapping.get'),
			},
			delete: op('connections.directoryProvisioning.delete'),
			get: op('connections.directoryProvisioning.get'),
			synchronizations: {
				create: op('connections.directoryProvisioning.synchronizations.create'),
			},
			synchronizedGroups: {
				create: op(
					'connections.directoryProvisioning.synchronizedGroups.create',
				),
				delete: op(
					'connections.directoryProvisioning.synchronizedGroups.delete',
				),
				list: op('connections.directoryProvisioning.synchronizedGroups.list'),
				replace: op(
					'connections.directoryProvisioning.synchronizedGroups.replace',
				),
			},
			update: op('connections.directoryProvisioning.update'),
		},
		get: op('connections.get'),
		getStatus: op('connections.getStatus'),
		keys: {
			create: op('connections.keys.create'),
			get: op('connections.keys.get'),
			rotate: op('connections.keys.rotate'),
		},
		list: op('connections.list'),
		scimConfiguration: {
			create: op('connections.scimConfiguration.create'),
			defaultMapping: {
				get: op('connections.scimConfiguration.defaultMapping.get'),
			},
			delete: op('connections.scimConfiguration.delete'),
			get: op('connections.scimConfiguration.get'),
			tokens: {
				create: op('connections.scimConfiguration.tokens.create'),
				delete: op('connections.scimConfiguration.tokens.delete'),
				get: op('connections.scimConfiguration.tokens.get'),
			},
			update: op('connections.scimConfiguration.update'),
		},
		update: op('connections.update'),
		users: {
			delete: op('connections.users.delete'),
		},
	},
	connectionsDirectoryProvisionings: {
		list: op('connectionsDirectoryProvisionings.list'),
	},
	connectionsScimConfigurations: {
		list: op('connectionsScimConfigurations.list'),
	},
	customDomains: {
		create: op('customDomains.create'),
		default: {
			get: op('customDomains.default.get'),
			update: op('customDomains.default.update'),
		},
		delete: op('customDomains.delete'),
		get: op('customDomains.get'),
		list: op('customDomains.list'),
		test: op('customDomains.test'),
		update: op('customDomains.update'),
		verify: op('customDomains.verify'),
	},
	deviceCredentials: {
		create: op('deviceCredentials.create'),
		delete: op('deviceCredentials.delete'),
		list: op('deviceCredentials.list'),
	},
	emailTemplates: {
		create: op('emailTemplates.create'),
		get: op('emailTemplates.get'),
		replace: op('emailTemplates.replace'),
		update: op('emailTemplates.update'),
	},
	emails: {
		provider: {
			create: op('emails.provider.create'),
			delete: op('emails.provider.delete'),
			get: op('emails.provider.get'),
			update: op('emails.provider.update'),
		},
	},
	eventStreams: {
		create: op('eventStreams.create'),
		delete: op('eventStreams.delete'),
		deliveries: {
			get: op('eventStreams.deliveries.get'),
			list: op('eventStreams.deliveries.list'),
		},
		get: op('eventStreams.get'),
		list: op('eventStreams.list'),
		postRedeliver: op('eventStreams.postRedeliver'),
		postRedeliverByEventId: op('eventStreams.postRedeliverByEventId'),
		test: op('eventStreams.test'),
		update: op('eventStreams.update'),
	},
	experimentation: {
		experiments: {
			advanceRamp: op('experimentation.experiments.advanceRamp'),
			create: op('experimentation.experiments.create'),
			delete: op('experimentation.experiments.delete'),
			get: op('experimentation.experiments.get'),
			list: op('experimentation.experiments.list'),
			update: op('experimentation.experiments.update'),
			validate: op('experimentation.experiments.validate'),
		},
		featureFlags: {
			create: op('experimentation.featureFlags.create'),
			delete: op('experimentation.featureFlags.delete'),
			get: op('experimentation.featureFlags.get'),
			list: op('experimentation.featureFlags.list'),
			update: op('experimentation.featureFlags.update'),
			variations: {
				create: op('experimentation.featureFlags.variations.create'),
				delete: op('experimentation.featureFlags.variations.delete'),
				get: op('experimentation.featureFlags.variations.get'),
				list: op('experimentation.featureFlags.variations.list'),
				update: op('experimentation.featureFlags.variations.update'),
			},
		},
		segments: {
			create: op('experimentation.segments.create'),
			delete: op('experimentation.segments.delete'),
			get: op('experimentation.segments.get'),
			list: op('experimentation.segments.list'),
			update: op('experimentation.segments.update'),
		},
	},
	flows: {
		create: op('flows.create'),
		delete: op('flows.delete'),
		executions: {
			delete: op('flows.executions.delete'),
			get: op('flows.executions.get'),
			list: op('flows.executions.list'),
		},
		get: op('flows.get'),
		list: op('flows.list'),
		update: op('flows.update'),
		vault: {
			connections: {
				create: op('flows.vault.connections.create'),
				delete: op('flows.vault.connections.delete'),
				get: op('flows.vault.connections.get'),
				list: op('flows.vault.connections.list'),
				update: op('flows.vault.connections.update'),
			},
		},
	},
	forms: {
		create: op('forms.create'),
		delete: op('forms.delete'),
		get: op('forms.get'),
		list: op('forms.list'),
		update: op('forms.update'),
	},
	grants: {
		deleteGrantsById: op('grants.deleteGrantsById'),
		deleteGrantsByUserId: op('grants.deleteGrantsByUserId'),
		list: op('grants.list'),
	},
	groups: {
		delete: op('groups.delete'),
		get: op('groups.get'),
		list: op('groups.list'),
		members: {
			list: op('groups.members.list'),
		},
		roles: {
			create: op('groups.roles.create'),
			delete: op('groups.roles.delete'),
			list: op('groups.roles.list'),
		},
	},
	guardian: {
		enrollments: {
			delete: op('guardian.enrollments.delete'),
			get: op('guardian.enrollments.get'),
			ticket: {
				create: op('guardian.enrollments.ticket.create'),
			},
		},
		factors: {
			duo: {
				settings: {
					get: op('guardian.factors.duo.settings.get'),
					replace: op('guardian.factors.duo.settings.replace'),
					update: op('guardian.factors.duo.settings.update'),
				},
			},
			email: {
				settings: {
					get: op('guardian.factors.email.settings.get'),
					replace: op('guardian.factors.email.settings.replace'),
				},
			},
			get: op('guardian.factors.get'),
			phone: {
				messageTypes: {
					get: op('guardian.factors.phone.messageTypes.get'),
					replace: op('guardian.factors.phone.messageTypes.replace'),
				},
				providers: {
					twilio: {
						get: op('guardian.factors.phone.providers.twilio.get'),
						replace: op('guardian.factors.phone.providers.twilio.replace'),
					},
				},
				selectedProvider: {
					get: op('guardian.factors.phone.selectedProvider.get'),
					replace: op('guardian.factors.phone.selectedProvider.replace'),
				},
				settings: {
					get: op('guardian.factors.phone.settings.get'),
					replace: op('guardian.factors.phone.settings.replace'),
				},
				templates: {
					get: op('guardian.factors.phone.templates.get'),
					replace: op('guardian.factors.phone.templates.replace'),
				},
			},
			pushNotification: {
				providers: {
					apns: {
						get: op('guardian.factors.pushNotification.providers.apns.get'),
						replace: op(
							'guardian.factors.pushNotification.providers.apns.replace',
						),
						update: op(
							'guardian.factors.pushNotification.providers.apns.update',
						),
					},
					fcm: {
						replace: op(
							'guardian.factors.pushNotification.providers.fcm.replace',
						),
						update: op(
							'guardian.factors.pushNotification.providers.fcm.update',
						),
					},
					fcmv1: {
						replace: op(
							'guardian.factors.pushNotification.providers.fcmv1.replace',
						),
						update: op(
							'guardian.factors.pushNotification.providers.fcmv1.update',
						),
					},
					sns: {
						get: op('guardian.factors.pushNotification.providers.sns.get'),
						replace: op(
							'guardian.factors.pushNotification.providers.sns.replace',
						),
						update: op(
							'guardian.factors.pushNotification.providers.sns.update',
						),
					},
				},
				selectedProvider: {
					get: op('guardian.factors.pushNotification.selectedProvider.get'),
					replace: op(
						'guardian.factors.pushNotification.selectedProvider.replace',
					),
				},
			},
			replace: op('guardian.factors.replace'),
			sms: {
				providers: {
					twilio: {
						get: op('guardian.factors.sms.providers.twilio.get'),
						replace: op('guardian.factors.sms.providers.twilio.replace'),
					},
				},
				selectedProvider: {
					get: op('guardian.factors.sms.selectedProvider.get'),
					replace: op('guardian.factors.sms.selectedProvider.replace'),
				},
				templates: {
					get: op('guardian.factors.sms.templates.get'),
					replace: op('guardian.factors.sms.templates.replace'),
				},
			},
		},
		policies: {
			get: op('guardian.policies.get'),
			replace: op('guardian.policies.replace'),
		},
		settings: {
			get: op('guardian.settings.get'),
			replace: op('guardian.settings.replace'),
		},
	},
	jobs: {
		errors: {
			get: op('jobs.errors.get'),
		},
		get: op('jobs.get'),
		usersExports: {
			create: op('jobs.usersExports.create'),
		},
		usersImports: {
			create: op('jobs.usersImports.create'),
		},
		verificationEmail: {
			create: op('jobs.verificationEmail.create'),
		},
	},
	keys: {
		customSigning: {
			delete: op('keys.customSigning.delete'),
			get: op('keys.customSigning.get'),
			replace: op('keys.customSigning.replace'),
		},
		encryption: {
			delete: op('keys.encryption.delete'),
			get: op('keys.encryption.get'),
			list: op('keys.encryption.list'),
			postEncryption: op('keys.encryption.postEncryption'),
			postEncryptionKey: op('keys.encryption.postEncryptionKey'),
			rekey: {
				create: op('keys.encryption.rekey.create'),
			},
			wrappingKey: {
				create: op('keys.encryption.wrappingKey.create'),
			},
		},
		networkAcls: {
			create: op('keys.networkAcls.create'),
			delete: op('keys.networkAcls.delete'),
			getAllKeysNetworkAcls: op('keys.networkAcls.getAllKeysNetworkAcls'),
			getKeysNetworkAcls: op('keys.networkAcls.getKeysNetworkAcls'),
		},
		signing: {
			getSigningKey: op('keys.signing.getSigningKey'),
			getSigningKeys: op('keys.signing.getSigningKeys'),
			revoke: {
				replace: op('keys.signing.revoke.replace'),
			},
			rotate: op('keys.signing.rotate'),
		},
	},
	logStreams: {
		create: op('logStreams.create'),
		delete: op('logStreams.delete'),
		get: op('logStreams.get'),
		list: op('logStreams.list'),
		update: op('logStreams.update'),
	},
	logs: {
		get: op('logs.get'),
		list: op('logs.list'),
	},
	networkAcls: {
		create: op('networkAcls.create'),
		delete: op('networkAcls.delete'),
		get: op('networkAcls.get'),
		list: op('networkAcls.list'),
		replace: op('networkAcls.replace'),
		update: op('networkAcls.update'),
	},
	organizations: {
		clientGrants: {
			create: op('organizations.clientGrants.create'),
			delete: op('organizations.clientGrants.delete'),
			list: op('organizations.clientGrants.list'),
		},
		clients: {
			create: op('organizations.clients.create'),
			delete: op('organizations.clients.delete'),
			get: op('organizations.clients.get'),
			list: op('organizations.clients.list'),
			update: op('organizations.clients.update'),
		},
		connections: {
			create: op('organizations.connections.create'),
			delete: op('organizations.connections.delete'),
			get: op('organizations.connections.get'),
			list: op('organizations.connections.list'),
			update: op('organizations.connections.update'),
		},
		create: op('organizations.create'),
		delete: op('organizations.delete'),
		discoveryDomains: {
			create: op('organizations.discoveryDomains.create'),
			delete: op('organizations.discoveryDomains.delete'),
			get: op('organizations.discoveryDomains.get'),
			list: op('organizations.discoveryDomains.list'),
			name: {
				get: op('organizations.discoveryDomains.name.get'),
			},
			update: op('organizations.discoveryDomains.update'),
		},
		enabledConnections: {
			create: op('organizations.enabledConnections.create'),
			delete: op('organizations.enabledConnections.delete'),
			get: op('organizations.enabledConnections.get'),
			list: op('organizations.enabledConnections.list'),
			update: op('organizations.enabledConnections.update'),
		},
		get: op('organizations.get'),
		groups: {
			list: op('organizations.groups.list'),
			roles: {
				create: op('organizations.groups.roles.create'),
				delete: op('organizations.groups.roles.delete'),
				list: op('organizations.groups.roles.list'),
			},
		},
		invitations: {
			create: op('organizations.invitations.create'),
			delete: op('organizations.invitations.delete'),
			get: op('organizations.invitations.get'),
			list: op('organizations.invitations.list'),
		},
		list: op('organizations.list'),
		members: {
			create: op('organizations.members.create'),
			delete: op('organizations.members.delete'),
			effectiveRoles: {
				list: op('organizations.members.effectiveRoles.list'),
				sources: {
					groups: {
						list: op(
							'organizations.members.effectiveRoles.sources.groups.list',
						),
					},
				},
			},
			list: op('organizations.members.list'),
			roles: {
				create: op('organizations.members.roles.create'),
				delete: op('organizations.members.roles.delete'),
				list: op('organizations.members.roles.list'),
			},
		},
		name: {
			get: op('organizations.name.get'),
		},
		roles: {
			groups: {
				list: op('organizations.roles.groups.list'),
			},
			members: {
				list: op('organizations.roles.members.list'),
			},
		},
		search: op('organizations.search'),
		update: op('organizations.update'),
	},
	portals: {
		create: op('portals.create'),
		delete: op('portals.delete'),
		get: op('portals.get'),
		list: op('portals.list'),
		update: op('portals.update'),
	},
	prompts: {
		customText: {
			get: op('prompts.customText.get'),
			replace: op('prompts.customText.replace'),
		},
		list: op('prompts.list'),
		partials: {
			get: op('prompts.partials.get'),
			replace: op('prompts.partials.replace'),
		},
		rendering: {
			list: op('prompts.rendering.list'),
			update: op('prompts.rendering.update'),
		},
		screen: {
			rendering: {
				get: op('prompts.screen.rendering.get'),
				update: op('prompts.screen.rendering.update'),
			},
		},
		update: op('prompts.update'),
	},
	rateLimitPolicies: {
		create: op('rateLimitPolicies.create'),
		delete: op('rateLimitPolicies.delete'),
		get: op('rateLimitPolicies.get'),
		list: op('rateLimitPolicies.list'),
		update: op('rateLimitPolicies.update'),
	},
	refreshTokens: {
		delete: op('refreshTokens.delete'),
		get: op('refreshTokens.get'),
		list: op('refreshTokens.list'),
		revoke: op('refreshTokens.revoke'),
		update: op('refreshTokens.update'),
	},
	resourceServers: {
		create: op('resourceServers.create'),
		delete: op('resourceServers.delete'),
		get: op('resourceServers.get'),
		list: op('resourceServers.list'),
		search: op('resourceServers.search'),
		update: op('resourceServers.update'),
	},
	riskAssessments: {
		settings: {
			get: op('riskAssessments.settings.get'),
			newDevice: {
				get: op('riskAssessments.settings.newDevice.get'),
				update: op('riskAssessments.settings.newDevice.update'),
			},
			update: op('riskAssessments.settings.update'),
		},
	},
	roles: {
		create: op('roles.create'),
		delete: op('roles.delete'),
		get: op('roles.get'),
		groups: {
			create: op('roles.groups.create'),
			delete: op('roles.groups.delete'),
			list: op('roles.groups.list'),
		},
		list: op('roles.list'),
		permissions: {
			create: op('roles.permissions.create'),
			delete: op('roles.permissions.delete'),
			list: op('roles.permissions.list'),
		},
		update: op('roles.update'),
		users: {
			create: op('roles.users.create'),
			list: op('roles.users.list'),
		},
	},
	selfServiceProfiles: {
		create: op('selfServiceProfiles.create'),
		customText: {
			get: op('selfServiceProfiles.customText.get'),
			replace: op('selfServiceProfiles.customText.replace'),
		},
		delete: op('selfServiceProfiles.delete'),
		get: op('selfServiceProfiles.get'),
		list: op('selfServiceProfiles.list'),
		ssoTicket: {
			create: op('selfServiceProfiles.ssoTicket.create'),
			revoke: op('selfServiceProfiles.ssoTicket.revoke'),
		},
		update: op('selfServiceProfiles.update'),
	},
	sessions: {
		delete: op('sessions.delete'),
		get: op('sessions.get'),
		revoke: op('sessions.revoke'),
		update: op('sessions.update'),
	},
	stats: {
		activeUsers: {
			get: op('stats.activeUsers.get'),
		},
		daily: {
			get: op('stats.daily.get'),
		},
	},
	supplementalSignals: {
		list: op('supplementalSignals.list'),
		update: op('supplementalSignals.update'),
	},
	tenants: {
		getSettings: op('tenants.getSettings'),
		updateSettings: op('tenants.updateSettings'),
	},
	tickets: {
		emailVerification: {
			create: op('tickets.emailVerification.create'),
		},
		passwordChange: {
			create: op('tickets.passwordChange.create'),
		},
	},
	tokenExchangeProfiles: {
		create: op('tokenExchangeProfiles.create'),
		delete: op('tokenExchangeProfiles.delete'),
		get: op('tokenExchangeProfiles.get'),
		list: op('tokenExchangeProfiles.list'),
		update: op('tokenExchangeProfiles.update'),
	},
	userAttributeProfiles: {
		create: op('userAttributeProfiles.create'),
		delete: op('userAttributeProfiles.delete'),
		get: op('userAttributeProfiles.get'),
		list: op('userAttributeProfiles.list'),
		templates: {
			getUserAttributeProfileTemplate: op(
				'userAttributeProfiles.templates.getUserAttributeProfileTemplate',
			),
			getUserAttributeProfileTemplates: op(
				'userAttributeProfiles.templates.getUserAttributeProfileTemplates',
			),
		},
		update: op('userAttributeProfiles.update'),
	},
	userBlocks: {
		deleteUserBlocks: op('userBlocks.deleteUserBlocks'),
		deleteUserBlocksById: op('userBlocks.deleteUserBlocksById'),
		get: op('userBlocks.get'),
		list: op('userBlocks.list'),
	},
	users: {
		authenticationMethods: {
			create: op('users.authenticationMethods.create'),
			deleteAuthenticationMethods: op(
				'users.authenticationMethods.deleteAuthenticationMethods',
			),
			deleteAuthenticationMethodsByAuthenticationMethodId: op(
				'users.authenticationMethods.deleteAuthenticationMethodsByAuthenticationMethodId',
			),
			get: op('users.authenticationMethods.get'),
			list: op('users.authenticationMethods.list'),
			replace: op('users.authenticationMethods.replace'),
			update: op('users.authenticationMethods.update'),
		},
		authenticators: {
			delete: op('users.authenticators.delete'),
		},
		connectedAccounts: {
			list: op('users.connectedAccounts.list'),
		},
		consentSigningKeys: {
			delete: op('users.consentSigningKeys.delete'),
			getUserConsentSigningKeyByKid: op(
				'users.consentSigningKeys.getUserConsentSigningKeyByKid',
			),
			getUserConsentSigningKeys: op(
				'users.consentSigningKeys.getUserConsentSigningKeys',
			),
		},
		create: op('users.create'),
		delete: op('users.delete'),
		effectivePermissions: {
			list: op('users.effectivePermissions.list'),
			sources: {
				effectiveRoles: {
					list: op('users.effectivePermissions.sources.effectiveRoles.list'),
				},
			},
		},
		effectiveRoles: {
			list: op('users.effectiveRoles.list'),
			sources: {
				groups: {
					list: op('users.effectiveRoles.sources.groups.list'),
				},
			},
		},
		enrollments: {
			get: op('users.enrollments.get'),
		},
		findByEmail: op('users.findByEmail'),
		get: op('users.get'),
		groups: {
			list: op('users.groups.list'),
		},
		identities: {
			create: op('users.identities.create'),
			delete: op('users.identities.delete'),
		},
		list: op('users.list'),
		logs: {
			list: op('users.logs.list'),
		},
		multifactor: {
			actions: {
				invalidateRememberBrowser: op(
					'users.multifactor.actions.invalidateRememberBrowser',
				),
			},
			delete: op('users.multifactor.delete'),
		},
		organizations: {
			list: op('users.organizations.list'),
		},
		permissions: {
			create: op('users.permissions.create'),
			delete: op('users.permissions.delete'),
			list: op('users.permissions.list'),
		},
		recoveryCodeRegeneration: {
			create: op('users.recoveryCodeRegeneration.create'),
		},
		refreshTokens: {
			delete: op('users.refreshTokens.delete'),
			list: op('users.refreshTokens.list'),
		},
		revokeAccess: op('users.revokeAccess'),
		riskAssessments: {
			clear: op('users.riskAssessments.clear'),
		},
		roles: {
			create: op('users.roles.create'),
			delete: op('users.roles.delete'),
			list: op('users.roles.list'),
		},
		sessions: {
			delete: op('users.sessions.delete'),
			list: op('users.sessions.list'),
		},
		update: op('users.update'),
	},
	verifiableCredentials: {
		verification: {
			templates: {
				create: op('verifiableCredentials.verification.templates.create'),
				delete: op('verifiableCredentials.verification.templates.delete'),
				get: op('verifiableCredentials.verification.templates.get'),
				list: op('verifiableCredentials.verification.templates.list'),
				update: op('verifiableCredentials.verification.templates.update'),
			},
		},
	},
	workloadIdentityIssuers: {
		create: op('workloadIdentityIssuers.create'),
		delete: op('workloadIdentityIssuers.delete'),
		get: op('workloadIdentityIssuers.get'),
		list: op('workloadIdentityIssuers.list'),
		update: op('workloadIdentityIssuers.update'),
	},
} as const;

export const auth0EndpointSchemas = {
	'actions.create': auth0SchemaEntry('actions.create'),
	'actions.delete': auth0SchemaEntry('actions.delete'),
	'actions.deploy': auth0SchemaEntry('actions.deploy'),
	'actions.executions.get': auth0SchemaEntry('actions.executions.get'),
	'actions.get': auth0SchemaEntry('actions.get'),
	'actions.list': auth0SchemaEntry('actions.list'),
	'actions.modules.create': auth0SchemaEntry('actions.modules.create'),
	'actions.modules.delete': auth0SchemaEntry('actions.modules.delete'),
	'actions.modules.get': auth0SchemaEntry('actions.modules.get'),
	'actions.modules.getActionModuleActions': auth0SchemaEntry(
		'actions.modules.getActionModuleActions',
	),
	'actions.modules.getActionModules': auth0SchemaEntry(
		'actions.modules.getActionModules',
	),
	'actions.modules.rollback': auth0SchemaEntry('actions.modules.rollback'),
	'actions.modules.update': auth0SchemaEntry('actions.modules.update'),
	'actions.modules.versions.create': auth0SchemaEntry(
		'actions.modules.versions.create',
	),
	'actions.modules.versions.get': auth0SchemaEntry(
		'actions.modules.versions.get',
	),
	'actions.modules.versions.list': auth0SchemaEntry(
		'actions.modules.versions.list',
	),
	'actions.test': auth0SchemaEntry('actions.test'),
	'actions.triggers.bindings.list': auth0SchemaEntry(
		'actions.triggers.bindings.list',
	),
	'actions.triggers.bindings.update': auth0SchemaEntry(
		'actions.triggers.bindings.update',
	),
	'actions.triggers.get': auth0SchemaEntry('actions.triggers.get'),
	'actions.update': auth0SchemaEntry('actions.update'),
	'actions.versions.deploy': auth0SchemaEntry('actions.versions.deploy'),
	'actions.versions.get': auth0SchemaEntry('actions.versions.get'),
	'actions.versions.list': auth0SchemaEntry('actions.versions.list'),
	'agents.create': auth0SchemaEntry('agents.create'),
	'agents.delete': auth0SchemaEntry('agents.delete'),
	'agents.get': auth0SchemaEntry('agents.get'),
	'agents.list': auth0SchemaEntry('agents.list'),
	'agents.update': auth0SchemaEntry('agents.update'),
	'anomaly.blocks.ips.delete': auth0SchemaEntry('anomaly.blocks.ips.delete'),
	'anomaly.blocks.ips.get': auth0SchemaEntry('anomaly.blocks.ips.get'),
	'attackProtection.botDetection.get': auth0SchemaEntry(
		'attackProtection.botDetection.get',
	),
	'attackProtection.botDetection.update': auth0SchemaEntry(
		'attackProtection.botDetection.update',
	),
	'attackProtection.breachedPasswordDetection.get': auth0SchemaEntry(
		'attackProtection.breachedPasswordDetection.get',
	),
	'attackProtection.breachedPasswordDetection.update': auth0SchemaEntry(
		'attackProtection.breachedPasswordDetection.update',
	),
	'attackProtection.bruteForceProtection.get': auth0SchemaEntry(
		'attackProtection.bruteForceProtection.get',
	),
	'attackProtection.bruteForceProtection.update': auth0SchemaEntry(
		'attackProtection.bruteForceProtection.update',
	),
	'attackProtection.captcha.get': auth0SchemaEntry(
		'attackProtection.captcha.get',
	),
	'attackProtection.captcha.update': auth0SchemaEntry(
		'attackProtection.captcha.update',
	),
	'attackProtection.phoneProviderProtection.get': auth0SchemaEntry(
		'attackProtection.phoneProviderProtection.get',
	),
	'attackProtection.phoneProviderProtection.update': auth0SchemaEntry(
		'attackProtection.phoneProviderProtection.update',
	),
	'attackProtection.suspiciousIpThrottling.get': auth0SchemaEntry(
		'attackProtection.suspiciousIpThrottling.get',
	),
	'attackProtection.suspiciousIpThrottling.update': auth0SchemaEntry(
		'attackProtection.suspiciousIpThrottling.update',
	),
	'branding.list': auth0SchemaEntry('branding.list'),
	'branding.phone.providers.create': auth0SchemaEntry(
		'branding.phone.providers.create',
	),
	'branding.phone.providers.delete': auth0SchemaEntry(
		'branding.phone.providers.delete',
	),
	'branding.phone.providers.getBrandingPhoneProviders': auth0SchemaEntry(
		'branding.phone.providers.getBrandingPhoneProviders',
	),
	'branding.phone.providers.getPhoneProvider': auth0SchemaEntry(
		'branding.phone.providers.getPhoneProvider',
	),
	'branding.phone.providers.try': auth0SchemaEntry(
		'branding.phone.providers.try',
	),
	'branding.phone.providers.update': auth0SchemaEntry(
		'branding.phone.providers.update',
	),
	'branding.phone.templates.create': auth0SchemaEntry(
		'branding.phone.templates.create',
	),
	'branding.phone.templates.delete': auth0SchemaEntry(
		'branding.phone.templates.delete',
	),
	'branding.phone.templates.getPhoneTemplate': auth0SchemaEntry(
		'branding.phone.templates.getPhoneTemplate',
	),
	'branding.phone.templates.getPhoneTemplates': auth0SchemaEntry(
		'branding.phone.templates.getPhoneTemplates',
	),
	'branding.phone.templates.reset.update': auth0SchemaEntry(
		'branding.phone.templates.reset.update',
	),
	'branding.phone.templates.try': auth0SchemaEntry(
		'branding.phone.templates.try',
	),
	'branding.phone.templates.update': auth0SchemaEntry(
		'branding.phone.templates.update',
	),
	'branding.templates.universalLogin.delete': auth0SchemaEntry(
		'branding.templates.universalLogin.delete',
	),
	'branding.templates.universalLogin.get': auth0SchemaEntry(
		'branding.templates.universalLogin.get',
	),
	'branding.templates.universalLogin.replace': auth0SchemaEntry(
		'branding.templates.universalLogin.replace',
	),
	'branding.themes.create': auth0SchemaEntry('branding.themes.create'),
	'branding.themes.default.get': auth0SchemaEntry(
		'branding.themes.default.get',
	),
	'branding.themes.delete': auth0SchemaEntry('branding.themes.delete'),
	'branding.themes.get': auth0SchemaEntry('branding.themes.get'),
	'branding.themes.update': auth0SchemaEntry('branding.themes.update'),
	'branding.update': auth0SchemaEntry('branding.update'),
	'clientGrants.create': auth0SchemaEntry('clientGrants.create'),
	'clientGrants.delete': auth0SchemaEntry('clientGrants.delete'),
	'clientGrants.get': auth0SchemaEntry('clientGrants.get'),
	'clientGrants.list': auth0SchemaEntry('clientGrants.list'),
	'clientGrants.organizations.list': auth0SchemaEntry(
		'clientGrants.organizations.list',
	),
	'clientGrants.search': auth0SchemaEntry('clientGrants.search'),
	'clientGrants.update': auth0SchemaEntry('clientGrants.update'),
	'clientProfiles.create': auth0SchemaEntry('clientProfiles.create'),
	'clientProfiles.delete': auth0SchemaEntry('clientProfiles.delete'),
	'clientProfiles.get': auth0SchemaEntry('clientProfiles.get'),
	'clientProfiles.list': auth0SchemaEntry('clientProfiles.list'),
	'clientProfiles.update': auth0SchemaEntry('clientProfiles.update'),
	'clients.cimd.preview.create': auth0SchemaEntry(
		'clients.cimd.preview.create',
	),
	'clients.cimd.register.create': auth0SchemaEntry(
		'clients.cimd.register.create',
	),
	'clients.connections.list': auth0SchemaEntry('clients.connections.list'),
	'clients.create': auth0SchemaEntry('clients.create'),
	'clients.credentials.create': auth0SchemaEntry('clients.credentials.create'),
	'clients.credentials.delete': auth0SchemaEntry('clients.credentials.delete'),
	'clients.credentials.getCredentials': auth0SchemaEntry(
		'clients.credentials.getCredentials',
	),
	'clients.credentials.getCredentialsByCredentialId': auth0SchemaEntry(
		'clients.credentials.getCredentialsByCredentialId',
	),
	'clients.credentials.update': auth0SchemaEntry('clients.credentials.update'),
	'clients.delete': auth0SchemaEntry('clients.delete'),
	'clients.get': auth0SchemaEntry('clients.get'),
	'clients.list': auth0SchemaEntry('clients.list'),
	'clients.rotateSecret': auth0SchemaEntry('clients.rotateSecret'),
	'clients.search': auth0SchemaEntry('clients.search'),
	'clients.update': auth0SchemaEntry('clients.update'),
	'connectionProfiles.create': auth0SchemaEntry('connectionProfiles.create'),
	'connectionProfiles.delete': auth0SchemaEntry('connectionProfiles.delete'),
	'connectionProfiles.get': auth0SchemaEntry('connectionProfiles.get'),
	'connectionProfiles.list': auth0SchemaEntry('connectionProfiles.list'),
	'connectionProfiles.templates.getConnectionProfileTemplate': auth0SchemaEntry(
		'connectionProfiles.templates.getConnectionProfileTemplate',
	),
	'connectionProfiles.templates.getConnectionProfileTemplates':
		auth0SchemaEntry(
			'connectionProfiles.templates.getConnectionProfileTemplates',
		),
	'connectionProfiles.update': auth0SchemaEntry('connectionProfiles.update'),
	'connections.clients.list': auth0SchemaEntry('connections.clients.list'),
	'connections.clients.update': auth0SchemaEntry('connections.clients.update'),
	'connections.create': auth0SchemaEntry('connections.create'),
	'connections.delete': auth0SchemaEntry('connections.delete'),
	'connections.directoryProvisioning.create': auth0SchemaEntry(
		'connections.directoryProvisioning.create',
	),
	'connections.directoryProvisioning.defaultMapping.get': auth0SchemaEntry(
		'connections.directoryProvisioning.defaultMapping.get',
	),
	'connections.directoryProvisioning.delete': auth0SchemaEntry(
		'connections.directoryProvisioning.delete',
	),
	'connections.directoryProvisioning.get': auth0SchemaEntry(
		'connections.directoryProvisioning.get',
	),
	'connections.directoryProvisioning.synchronizations.create': auth0SchemaEntry(
		'connections.directoryProvisioning.synchronizations.create',
	),
	'connections.directoryProvisioning.synchronizedGroups.create':
		auth0SchemaEntry(
			'connections.directoryProvisioning.synchronizedGroups.create',
		),
	'connections.directoryProvisioning.synchronizedGroups.delete':
		auth0SchemaEntry(
			'connections.directoryProvisioning.synchronizedGroups.delete',
		),
	'connections.directoryProvisioning.synchronizedGroups.list': auth0SchemaEntry(
		'connections.directoryProvisioning.synchronizedGroups.list',
	),
	'connections.directoryProvisioning.synchronizedGroups.replace':
		auth0SchemaEntry(
			'connections.directoryProvisioning.synchronizedGroups.replace',
		),
	'connections.directoryProvisioning.update': auth0SchemaEntry(
		'connections.directoryProvisioning.update',
	),
	'connections.get': auth0SchemaEntry('connections.get'),
	'connections.getStatus': auth0SchemaEntry('connections.getStatus'),
	'connections.keys.create': auth0SchemaEntry('connections.keys.create'),
	'connections.keys.get': auth0SchemaEntry('connections.keys.get'),
	'connections.keys.rotate': auth0SchemaEntry('connections.keys.rotate'),
	'connections.list': auth0SchemaEntry('connections.list'),
	'connections.scimConfiguration.create': auth0SchemaEntry(
		'connections.scimConfiguration.create',
	),
	'connections.scimConfiguration.defaultMapping.get': auth0SchemaEntry(
		'connections.scimConfiguration.defaultMapping.get',
	),
	'connections.scimConfiguration.delete': auth0SchemaEntry(
		'connections.scimConfiguration.delete',
	),
	'connections.scimConfiguration.get': auth0SchemaEntry(
		'connections.scimConfiguration.get',
	),
	'connections.scimConfiguration.tokens.create': auth0SchemaEntry(
		'connections.scimConfiguration.tokens.create',
	),
	'connections.scimConfiguration.tokens.delete': auth0SchemaEntry(
		'connections.scimConfiguration.tokens.delete',
	),
	'connections.scimConfiguration.tokens.get': auth0SchemaEntry(
		'connections.scimConfiguration.tokens.get',
	),
	'connections.scimConfiguration.update': auth0SchemaEntry(
		'connections.scimConfiguration.update',
	),
	'connections.update': auth0SchemaEntry('connections.update'),
	'connections.users.delete': auth0SchemaEntry('connections.users.delete'),
	'connectionsDirectoryProvisionings.list': auth0SchemaEntry(
		'connectionsDirectoryProvisionings.list',
	),
	'connectionsScimConfigurations.list': auth0SchemaEntry(
		'connectionsScimConfigurations.list',
	),
	'customDomains.create': auth0SchemaEntry('customDomains.create'),
	'customDomains.default.get': auth0SchemaEntry('customDomains.default.get'),
	'customDomains.default.update': auth0SchemaEntry(
		'customDomains.default.update',
	),
	'customDomains.delete': auth0SchemaEntry('customDomains.delete'),
	'customDomains.get': auth0SchemaEntry('customDomains.get'),
	'customDomains.list': auth0SchemaEntry('customDomains.list'),
	'customDomains.test': auth0SchemaEntry('customDomains.test'),
	'customDomains.update': auth0SchemaEntry('customDomains.update'),
	'customDomains.verify': auth0SchemaEntry('customDomains.verify'),
	'deviceCredentials.create': auth0SchemaEntry('deviceCredentials.create'),
	'deviceCredentials.delete': auth0SchemaEntry('deviceCredentials.delete'),
	'deviceCredentials.list': auth0SchemaEntry('deviceCredentials.list'),
	'emailTemplates.create': auth0SchemaEntry('emailTemplates.create'),
	'emailTemplates.get': auth0SchemaEntry('emailTemplates.get'),
	'emailTemplates.replace': auth0SchemaEntry('emailTemplates.replace'),
	'emailTemplates.update': auth0SchemaEntry('emailTemplates.update'),
	'emails.provider.create': auth0SchemaEntry('emails.provider.create'),
	'emails.provider.delete': auth0SchemaEntry('emails.provider.delete'),
	'emails.provider.get': auth0SchemaEntry('emails.provider.get'),
	'emails.provider.update': auth0SchemaEntry('emails.provider.update'),
	'eventStreams.create': auth0SchemaEntry('eventStreams.create'),
	'eventStreams.delete': auth0SchemaEntry('eventStreams.delete'),
	'eventStreams.deliveries.get': auth0SchemaEntry(
		'eventStreams.deliveries.get',
	),
	'eventStreams.deliveries.list': auth0SchemaEntry(
		'eventStreams.deliveries.list',
	),
	'eventStreams.get': auth0SchemaEntry('eventStreams.get'),
	'eventStreams.list': auth0SchemaEntry('eventStreams.list'),
	'eventStreams.postRedeliver': auth0SchemaEntry('eventStreams.postRedeliver'),
	'eventStreams.postRedeliverByEventId': auth0SchemaEntry(
		'eventStreams.postRedeliverByEventId',
	),
	'eventStreams.test': auth0SchemaEntry('eventStreams.test'),
	'eventStreams.update': auth0SchemaEntry('eventStreams.update'),
	'experimentation.experiments.advanceRamp': auth0SchemaEntry(
		'experimentation.experiments.advanceRamp',
	),
	'experimentation.experiments.create': auth0SchemaEntry(
		'experimentation.experiments.create',
	),
	'experimentation.experiments.delete': auth0SchemaEntry(
		'experimentation.experiments.delete',
	),
	'experimentation.experiments.get': auth0SchemaEntry(
		'experimentation.experiments.get',
	),
	'experimentation.experiments.list': auth0SchemaEntry(
		'experimentation.experiments.list',
	),
	'experimentation.experiments.update': auth0SchemaEntry(
		'experimentation.experiments.update',
	),
	'experimentation.experiments.validate': auth0SchemaEntry(
		'experimentation.experiments.validate',
	),
	'experimentation.featureFlags.create': auth0SchemaEntry(
		'experimentation.featureFlags.create',
	),
	'experimentation.featureFlags.delete': auth0SchemaEntry(
		'experimentation.featureFlags.delete',
	),
	'experimentation.featureFlags.get': auth0SchemaEntry(
		'experimentation.featureFlags.get',
	),
	'experimentation.featureFlags.list': auth0SchemaEntry(
		'experimentation.featureFlags.list',
	),
	'experimentation.featureFlags.update': auth0SchemaEntry(
		'experimentation.featureFlags.update',
	),
	'experimentation.featureFlags.variations.create': auth0SchemaEntry(
		'experimentation.featureFlags.variations.create',
	),
	'experimentation.featureFlags.variations.delete': auth0SchemaEntry(
		'experimentation.featureFlags.variations.delete',
	),
	'experimentation.featureFlags.variations.get': auth0SchemaEntry(
		'experimentation.featureFlags.variations.get',
	),
	'experimentation.featureFlags.variations.list': auth0SchemaEntry(
		'experimentation.featureFlags.variations.list',
	),
	'experimentation.featureFlags.variations.update': auth0SchemaEntry(
		'experimentation.featureFlags.variations.update',
	),
	'experimentation.segments.create': auth0SchemaEntry(
		'experimentation.segments.create',
	),
	'experimentation.segments.delete': auth0SchemaEntry(
		'experimentation.segments.delete',
	),
	'experimentation.segments.get': auth0SchemaEntry(
		'experimentation.segments.get',
	),
	'experimentation.segments.list': auth0SchemaEntry(
		'experimentation.segments.list',
	),
	'experimentation.segments.update': auth0SchemaEntry(
		'experimentation.segments.update',
	),
	'flows.create': auth0SchemaEntry('flows.create'),
	'flows.delete': auth0SchemaEntry('flows.delete'),
	'flows.executions.delete': auth0SchemaEntry('flows.executions.delete'),
	'flows.executions.get': auth0SchemaEntry('flows.executions.get'),
	'flows.executions.list': auth0SchemaEntry('flows.executions.list'),
	'flows.get': auth0SchemaEntry('flows.get'),
	'flows.list': auth0SchemaEntry('flows.list'),
	'flows.update': auth0SchemaEntry('flows.update'),
	'flows.vault.connections.create': auth0SchemaEntry(
		'flows.vault.connections.create',
	),
	'flows.vault.connections.delete': auth0SchemaEntry(
		'flows.vault.connections.delete',
	),
	'flows.vault.connections.get': auth0SchemaEntry(
		'flows.vault.connections.get',
	),
	'flows.vault.connections.list': auth0SchemaEntry(
		'flows.vault.connections.list',
	),
	'flows.vault.connections.update': auth0SchemaEntry(
		'flows.vault.connections.update',
	),
	'forms.create': auth0SchemaEntry('forms.create'),
	'forms.delete': auth0SchemaEntry('forms.delete'),
	'forms.get': auth0SchemaEntry('forms.get'),
	'forms.list': auth0SchemaEntry('forms.list'),
	'forms.update': auth0SchemaEntry('forms.update'),
	'grants.deleteGrantsById': auth0SchemaEntry('grants.deleteGrantsById'),
	'grants.deleteGrantsByUserId': auth0SchemaEntry(
		'grants.deleteGrantsByUserId',
	),
	'grants.list': auth0SchemaEntry('grants.list'),
	'groups.delete': auth0SchemaEntry('groups.delete'),
	'groups.get': auth0SchemaEntry('groups.get'),
	'groups.list': auth0SchemaEntry('groups.list'),
	'groups.members.list': auth0SchemaEntry('groups.members.list'),
	'groups.roles.create': auth0SchemaEntry('groups.roles.create'),
	'groups.roles.delete': auth0SchemaEntry('groups.roles.delete'),
	'groups.roles.list': auth0SchemaEntry('groups.roles.list'),
	'guardian.enrollments.delete': auth0SchemaEntry(
		'guardian.enrollments.delete',
	),
	'guardian.enrollments.get': auth0SchemaEntry('guardian.enrollments.get'),
	'guardian.enrollments.ticket.create': auth0SchemaEntry(
		'guardian.enrollments.ticket.create',
	),
	'guardian.factors.duo.settings.get': auth0SchemaEntry(
		'guardian.factors.duo.settings.get',
	),
	'guardian.factors.duo.settings.replace': auth0SchemaEntry(
		'guardian.factors.duo.settings.replace',
	),
	'guardian.factors.duo.settings.update': auth0SchemaEntry(
		'guardian.factors.duo.settings.update',
	),
	'guardian.factors.email.settings.get': auth0SchemaEntry(
		'guardian.factors.email.settings.get',
	),
	'guardian.factors.email.settings.replace': auth0SchemaEntry(
		'guardian.factors.email.settings.replace',
	),
	'guardian.factors.get': auth0SchemaEntry('guardian.factors.get'),
	'guardian.factors.phone.messageTypes.get': auth0SchemaEntry(
		'guardian.factors.phone.messageTypes.get',
	),
	'guardian.factors.phone.messageTypes.replace': auth0SchemaEntry(
		'guardian.factors.phone.messageTypes.replace',
	),
	'guardian.factors.phone.providers.twilio.get': auth0SchemaEntry(
		'guardian.factors.phone.providers.twilio.get',
	),
	'guardian.factors.phone.providers.twilio.replace': auth0SchemaEntry(
		'guardian.factors.phone.providers.twilio.replace',
	),
	'guardian.factors.phone.selectedProvider.get': auth0SchemaEntry(
		'guardian.factors.phone.selectedProvider.get',
	),
	'guardian.factors.phone.selectedProvider.replace': auth0SchemaEntry(
		'guardian.factors.phone.selectedProvider.replace',
	),
	'guardian.factors.phone.settings.get': auth0SchemaEntry(
		'guardian.factors.phone.settings.get',
	),
	'guardian.factors.phone.settings.replace': auth0SchemaEntry(
		'guardian.factors.phone.settings.replace',
	),
	'guardian.factors.phone.templates.get': auth0SchemaEntry(
		'guardian.factors.phone.templates.get',
	),
	'guardian.factors.phone.templates.replace': auth0SchemaEntry(
		'guardian.factors.phone.templates.replace',
	),
	'guardian.factors.pushNotification.providers.apns.get': auth0SchemaEntry(
		'guardian.factors.pushNotification.providers.apns.get',
	),
	'guardian.factors.pushNotification.providers.apns.replace': auth0SchemaEntry(
		'guardian.factors.pushNotification.providers.apns.replace',
	),
	'guardian.factors.pushNotification.providers.apns.update': auth0SchemaEntry(
		'guardian.factors.pushNotification.providers.apns.update',
	),
	'guardian.factors.pushNotification.providers.fcm.replace': auth0SchemaEntry(
		'guardian.factors.pushNotification.providers.fcm.replace',
	),
	'guardian.factors.pushNotification.providers.fcm.update': auth0SchemaEntry(
		'guardian.factors.pushNotification.providers.fcm.update',
	),
	'guardian.factors.pushNotification.providers.fcmv1.replace': auth0SchemaEntry(
		'guardian.factors.pushNotification.providers.fcmv1.replace',
	),
	'guardian.factors.pushNotification.providers.fcmv1.update': auth0SchemaEntry(
		'guardian.factors.pushNotification.providers.fcmv1.update',
	),
	'guardian.factors.pushNotification.providers.sns.get': auth0SchemaEntry(
		'guardian.factors.pushNotification.providers.sns.get',
	),
	'guardian.factors.pushNotification.providers.sns.replace': auth0SchemaEntry(
		'guardian.factors.pushNotification.providers.sns.replace',
	),
	'guardian.factors.pushNotification.providers.sns.update': auth0SchemaEntry(
		'guardian.factors.pushNotification.providers.sns.update',
	),
	'guardian.factors.pushNotification.selectedProvider.get': auth0SchemaEntry(
		'guardian.factors.pushNotification.selectedProvider.get',
	),
	'guardian.factors.pushNotification.selectedProvider.replace':
		auth0SchemaEntry(
			'guardian.factors.pushNotification.selectedProvider.replace',
		),
	'guardian.factors.replace': auth0SchemaEntry('guardian.factors.replace'),
	'guardian.factors.sms.providers.twilio.get': auth0SchemaEntry(
		'guardian.factors.sms.providers.twilio.get',
	),
	'guardian.factors.sms.providers.twilio.replace': auth0SchemaEntry(
		'guardian.factors.sms.providers.twilio.replace',
	),
	'guardian.factors.sms.selectedProvider.get': auth0SchemaEntry(
		'guardian.factors.sms.selectedProvider.get',
	),
	'guardian.factors.sms.selectedProvider.replace': auth0SchemaEntry(
		'guardian.factors.sms.selectedProvider.replace',
	),
	'guardian.factors.sms.templates.get': auth0SchemaEntry(
		'guardian.factors.sms.templates.get',
	),
	'guardian.factors.sms.templates.replace': auth0SchemaEntry(
		'guardian.factors.sms.templates.replace',
	),
	'guardian.policies.get': auth0SchemaEntry('guardian.policies.get'),
	'guardian.policies.replace': auth0SchemaEntry('guardian.policies.replace'),
	'guardian.settings.get': auth0SchemaEntry('guardian.settings.get'),
	'guardian.settings.replace': auth0SchemaEntry('guardian.settings.replace'),
	'jobs.errors.get': auth0SchemaEntry('jobs.errors.get'),
	'jobs.get': auth0SchemaEntry('jobs.get'),
	'jobs.usersExports.create': auth0SchemaEntry('jobs.usersExports.create'),
	'jobs.usersImports.create': auth0SchemaEntry('jobs.usersImports.create'),
	'jobs.verificationEmail.create': auth0SchemaEntry(
		'jobs.verificationEmail.create',
	),
	'keys.customSigning.delete': auth0SchemaEntry('keys.customSigning.delete'),
	'keys.customSigning.get': auth0SchemaEntry('keys.customSigning.get'),
	'keys.customSigning.replace': auth0SchemaEntry('keys.customSigning.replace'),
	'keys.encryption.delete': auth0SchemaEntry('keys.encryption.delete'),
	'keys.encryption.get': auth0SchemaEntry('keys.encryption.get'),
	'keys.encryption.list': auth0SchemaEntry('keys.encryption.list'),
	'keys.encryption.postEncryption': auth0SchemaEntry(
		'keys.encryption.postEncryption',
	),
	'keys.encryption.postEncryptionKey': auth0SchemaEntry(
		'keys.encryption.postEncryptionKey',
	),
	'keys.encryption.rekey.create': auth0SchemaEntry(
		'keys.encryption.rekey.create',
	),
	'keys.encryption.wrappingKey.create': auth0SchemaEntry(
		'keys.encryption.wrappingKey.create',
	),
	'keys.networkAcls.create': auth0SchemaEntry('keys.networkAcls.create'),
	'keys.networkAcls.delete': auth0SchemaEntry('keys.networkAcls.delete'),
	'keys.networkAcls.getAllKeysNetworkAcls': auth0SchemaEntry(
		'keys.networkAcls.getAllKeysNetworkAcls',
	),
	'keys.networkAcls.getKeysNetworkAcls': auth0SchemaEntry(
		'keys.networkAcls.getKeysNetworkAcls',
	),
	'keys.signing.getSigningKey': auth0SchemaEntry('keys.signing.getSigningKey'),
	'keys.signing.getSigningKeys': auth0SchemaEntry(
		'keys.signing.getSigningKeys',
	),
	'keys.signing.revoke.replace': auth0SchemaEntry(
		'keys.signing.revoke.replace',
	),
	'keys.signing.rotate': auth0SchemaEntry('keys.signing.rotate'),
	'logStreams.create': auth0SchemaEntry('logStreams.create'),
	'logStreams.delete': auth0SchemaEntry('logStreams.delete'),
	'logStreams.get': auth0SchemaEntry('logStreams.get'),
	'logStreams.list': auth0SchemaEntry('logStreams.list'),
	'logStreams.update': auth0SchemaEntry('logStreams.update'),
	'logs.get': auth0SchemaEntry('logs.get'),
	'logs.list': auth0SchemaEntry('logs.list'),
	'networkAcls.create': auth0SchemaEntry('networkAcls.create'),
	'networkAcls.delete': auth0SchemaEntry('networkAcls.delete'),
	'networkAcls.get': auth0SchemaEntry('networkAcls.get'),
	'networkAcls.list': auth0SchemaEntry('networkAcls.list'),
	'networkAcls.replace': auth0SchemaEntry('networkAcls.replace'),
	'networkAcls.update': auth0SchemaEntry('networkAcls.update'),
	'organizations.clientGrants.create': auth0SchemaEntry(
		'organizations.clientGrants.create',
	),
	'organizations.clientGrants.delete': auth0SchemaEntry(
		'organizations.clientGrants.delete',
	),
	'organizations.clientGrants.list': auth0SchemaEntry(
		'organizations.clientGrants.list',
	),
	'organizations.clients.create': auth0SchemaEntry(
		'organizations.clients.create',
	),
	'organizations.clients.delete': auth0SchemaEntry(
		'organizations.clients.delete',
	),
	'organizations.clients.get': auth0SchemaEntry('organizations.clients.get'),
	'organizations.clients.list': auth0SchemaEntry('organizations.clients.list'),
	'organizations.clients.update': auth0SchemaEntry(
		'organizations.clients.update',
	),
	'organizations.connections.create': auth0SchemaEntry(
		'organizations.connections.create',
	),
	'organizations.connections.delete': auth0SchemaEntry(
		'organizations.connections.delete',
	),
	'organizations.connections.get': auth0SchemaEntry(
		'organizations.connections.get',
	),
	'organizations.connections.list': auth0SchemaEntry(
		'organizations.connections.list',
	),
	'organizations.connections.update': auth0SchemaEntry(
		'organizations.connections.update',
	),
	'organizations.create': auth0SchemaEntry('organizations.create'),
	'organizations.delete': auth0SchemaEntry('organizations.delete'),
	'organizations.discoveryDomains.create': auth0SchemaEntry(
		'organizations.discoveryDomains.create',
	),
	'organizations.discoveryDomains.delete': auth0SchemaEntry(
		'organizations.discoveryDomains.delete',
	),
	'organizations.discoveryDomains.get': auth0SchemaEntry(
		'organizations.discoveryDomains.get',
	),
	'organizations.discoveryDomains.list': auth0SchemaEntry(
		'organizations.discoveryDomains.list',
	),
	'organizations.discoveryDomains.name.get': auth0SchemaEntry(
		'organizations.discoveryDomains.name.get',
	),
	'organizations.discoveryDomains.update': auth0SchemaEntry(
		'organizations.discoveryDomains.update',
	),
	'organizations.enabledConnections.create': auth0SchemaEntry(
		'organizations.enabledConnections.create',
	),
	'organizations.enabledConnections.delete': auth0SchemaEntry(
		'organizations.enabledConnections.delete',
	),
	'organizations.enabledConnections.get': auth0SchemaEntry(
		'organizations.enabledConnections.get',
	),
	'organizations.enabledConnections.list': auth0SchemaEntry(
		'organizations.enabledConnections.list',
	),
	'organizations.enabledConnections.update': auth0SchemaEntry(
		'organizations.enabledConnections.update',
	),
	'organizations.get': auth0SchemaEntry('organizations.get'),
	'organizations.groups.list': auth0SchemaEntry('organizations.groups.list'),
	'organizations.groups.roles.create': auth0SchemaEntry(
		'organizations.groups.roles.create',
	),
	'organizations.groups.roles.delete': auth0SchemaEntry(
		'organizations.groups.roles.delete',
	),
	'organizations.groups.roles.list': auth0SchemaEntry(
		'organizations.groups.roles.list',
	),
	'organizations.invitations.create': auth0SchemaEntry(
		'organizations.invitations.create',
	),
	'organizations.invitations.delete': auth0SchemaEntry(
		'organizations.invitations.delete',
	),
	'organizations.invitations.get': auth0SchemaEntry(
		'organizations.invitations.get',
	),
	'organizations.invitations.list': auth0SchemaEntry(
		'organizations.invitations.list',
	),
	'organizations.list': auth0SchemaEntry('organizations.list'),
	'organizations.members.create': auth0SchemaEntry(
		'organizations.members.create',
	),
	'organizations.members.delete': auth0SchemaEntry(
		'organizations.members.delete',
	),
	'organizations.members.effectiveRoles.list': auth0SchemaEntry(
		'organizations.members.effectiveRoles.list',
	),
	'organizations.members.effectiveRoles.sources.groups.list': auth0SchemaEntry(
		'organizations.members.effectiveRoles.sources.groups.list',
	),
	'organizations.members.list': auth0SchemaEntry('organizations.members.list'),
	'organizations.members.roles.create': auth0SchemaEntry(
		'organizations.members.roles.create',
	),
	'organizations.members.roles.delete': auth0SchemaEntry(
		'organizations.members.roles.delete',
	),
	'organizations.members.roles.list': auth0SchemaEntry(
		'organizations.members.roles.list',
	),
	'organizations.name.get': auth0SchemaEntry('organizations.name.get'),
	'organizations.roles.groups.list': auth0SchemaEntry(
		'organizations.roles.groups.list',
	),
	'organizations.roles.members.list': auth0SchemaEntry(
		'organizations.roles.members.list',
	),
	'organizations.search': auth0SchemaEntry('organizations.search'),
	'organizations.update': auth0SchemaEntry('organizations.update'),
	'portals.create': auth0SchemaEntry('portals.create'),
	'portals.delete': auth0SchemaEntry('portals.delete'),
	'portals.get': auth0SchemaEntry('portals.get'),
	'portals.list': auth0SchemaEntry('portals.list'),
	'portals.update': auth0SchemaEntry('portals.update'),
	'prompts.customText.get': auth0SchemaEntry('prompts.customText.get'),
	'prompts.customText.replace': auth0SchemaEntry('prompts.customText.replace'),
	'prompts.list': auth0SchemaEntry('prompts.list'),
	'prompts.partials.get': auth0SchemaEntry('prompts.partials.get'),
	'prompts.partials.replace': auth0SchemaEntry('prompts.partials.replace'),
	'prompts.rendering.list': auth0SchemaEntry('prompts.rendering.list'),
	'prompts.rendering.update': auth0SchemaEntry('prompts.rendering.update'),
	'prompts.screen.rendering.get': auth0SchemaEntry(
		'prompts.screen.rendering.get',
	),
	'prompts.screen.rendering.update': auth0SchemaEntry(
		'prompts.screen.rendering.update',
	),
	'prompts.update': auth0SchemaEntry('prompts.update'),
	'rateLimitPolicies.create': auth0SchemaEntry('rateLimitPolicies.create'),
	'rateLimitPolicies.delete': auth0SchemaEntry('rateLimitPolicies.delete'),
	'rateLimitPolicies.get': auth0SchemaEntry('rateLimitPolicies.get'),
	'rateLimitPolicies.list': auth0SchemaEntry('rateLimitPolicies.list'),
	'rateLimitPolicies.update': auth0SchemaEntry('rateLimitPolicies.update'),
	'refreshTokens.delete': auth0SchemaEntry('refreshTokens.delete'),
	'refreshTokens.get': auth0SchemaEntry('refreshTokens.get'),
	'refreshTokens.list': auth0SchemaEntry('refreshTokens.list'),
	'refreshTokens.revoke': auth0SchemaEntry('refreshTokens.revoke'),
	'refreshTokens.update': auth0SchemaEntry('refreshTokens.update'),
	'resourceServers.create': auth0SchemaEntry('resourceServers.create'),
	'resourceServers.delete': auth0SchemaEntry('resourceServers.delete'),
	'resourceServers.get': auth0SchemaEntry('resourceServers.get'),
	'resourceServers.list': auth0SchemaEntry('resourceServers.list'),
	'resourceServers.search': auth0SchemaEntry('resourceServers.search'),
	'resourceServers.update': auth0SchemaEntry('resourceServers.update'),
	'riskAssessments.settings.get': auth0SchemaEntry(
		'riskAssessments.settings.get',
	),
	'riskAssessments.settings.newDevice.get': auth0SchemaEntry(
		'riskAssessments.settings.newDevice.get',
	),
	'riskAssessments.settings.newDevice.update': auth0SchemaEntry(
		'riskAssessments.settings.newDevice.update',
	),
	'riskAssessments.settings.update': auth0SchemaEntry(
		'riskAssessments.settings.update',
	),
	'roles.create': auth0SchemaEntry('roles.create'),
	'roles.delete': auth0SchemaEntry('roles.delete'),
	'roles.get': auth0SchemaEntry('roles.get'),
	'roles.groups.create': auth0SchemaEntry('roles.groups.create'),
	'roles.groups.delete': auth0SchemaEntry('roles.groups.delete'),
	'roles.groups.list': auth0SchemaEntry('roles.groups.list'),
	'roles.list': auth0SchemaEntry('roles.list'),
	'roles.permissions.create': auth0SchemaEntry('roles.permissions.create'),
	'roles.permissions.delete': auth0SchemaEntry('roles.permissions.delete'),
	'roles.permissions.list': auth0SchemaEntry('roles.permissions.list'),
	'roles.update': auth0SchemaEntry('roles.update'),
	'roles.users.create': auth0SchemaEntry('roles.users.create'),
	'roles.users.list': auth0SchemaEntry('roles.users.list'),
	'selfServiceProfiles.create': auth0SchemaEntry('selfServiceProfiles.create'),
	'selfServiceProfiles.customText.get': auth0SchemaEntry(
		'selfServiceProfiles.customText.get',
	),
	'selfServiceProfiles.customText.replace': auth0SchemaEntry(
		'selfServiceProfiles.customText.replace',
	),
	'selfServiceProfiles.delete': auth0SchemaEntry('selfServiceProfiles.delete'),
	'selfServiceProfiles.get': auth0SchemaEntry('selfServiceProfiles.get'),
	'selfServiceProfiles.list': auth0SchemaEntry('selfServiceProfiles.list'),
	'selfServiceProfiles.ssoTicket.create': auth0SchemaEntry(
		'selfServiceProfiles.ssoTicket.create',
	),
	'selfServiceProfiles.ssoTicket.revoke': auth0SchemaEntry(
		'selfServiceProfiles.ssoTicket.revoke',
	),
	'selfServiceProfiles.update': auth0SchemaEntry('selfServiceProfiles.update'),
	'sessions.delete': auth0SchemaEntry('sessions.delete'),
	'sessions.get': auth0SchemaEntry('sessions.get'),
	'sessions.revoke': auth0SchemaEntry('sessions.revoke'),
	'sessions.update': auth0SchemaEntry('sessions.update'),
	'stats.activeUsers.get': auth0SchemaEntry('stats.activeUsers.get'),
	'stats.daily.get': auth0SchemaEntry('stats.daily.get'),
	'supplementalSignals.list': auth0SchemaEntry('supplementalSignals.list'),
	'supplementalSignals.update': auth0SchemaEntry('supplementalSignals.update'),
	'tenants.getSettings': auth0SchemaEntry('tenants.getSettings'),
	'tenants.updateSettings': auth0SchemaEntry('tenants.updateSettings'),
	'tickets.emailVerification.create': auth0SchemaEntry(
		'tickets.emailVerification.create',
	),
	'tickets.passwordChange.create': auth0SchemaEntry(
		'tickets.passwordChange.create',
	),
	'tokenExchangeProfiles.create': auth0SchemaEntry(
		'tokenExchangeProfiles.create',
	),
	'tokenExchangeProfiles.delete': auth0SchemaEntry(
		'tokenExchangeProfiles.delete',
	),
	'tokenExchangeProfiles.get': auth0SchemaEntry('tokenExchangeProfiles.get'),
	'tokenExchangeProfiles.list': auth0SchemaEntry('tokenExchangeProfiles.list'),
	'tokenExchangeProfiles.update': auth0SchemaEntry(
		'tokenExchangeProfiles.update',
	),
	'userAttributeProfiles.create': auth0SchemaEntry(
		'userAttributeProfiles.create',
	),
	'userAttributeProfiles.delete': auth0SchemaEntry(
		'userAttributeProfiles.delete',
	),
	'userAttributeProfiles.get': auth0SchemaEntry('userAttributeProfiles.get'),
	'userAttributeProfiles.list': auth0SchemaEntry('userAttributeProfiles.list'),
	'userAttributeProfiles.templates.getUserAttributeProfileTemplate':
		auth0SchemaEntry(
			'userAttributeProfiles.templates.getUserAttributeProfileTemplate',
		),
	'userAttributeProfiles.templates.getUserAttributeProfileTemplates':
		auth0SchemaEntry(
			'userAttributeProfiles.templates.getUserAttributeProfileTemplates',
		),
	'userAttributeProfiles.update': auth0SchemaEntry(
		'userAttributeProfiles.update',
	),
	'userBlocks.deleteUserBlocks': auth0SchemaEntry(
		'userBlocks.deleteUserBlocks',
	),
	'userBlocks.deleteUserBlocksById': auth0SchemaEntry(
		'userBlocks.deleteUserBlocksById',
	),
	'userBlocks.get': auth0SchemaEntry('userBlocks.get'),
	'userBlocks.list': auth0SchemaEntry('userBlocks.list'),
	'users.authenticationMethods.create': auth0SchemaEntry(
		'users.authenticationMethods.create',
	),
	'users.authenticationMethods.deleteAuthenticationMethods': auth0SchemaEntry(
		'users.authenticationMethods.deleteAuthenticationMethods',
	),
	'users.authenticationMethods.deleteAuthenticationMethodsByAuthenticationMethodId':
		auth0SchemaEntry(
			'users.authenticationMethods.deleteAuthenticationMethodsByAuthenticationMethodId',
		),
	'users.authenticationMethods.get': auth0SchemaEntry(
		'users.authenticationMethods.get',
	),
	'users.authenticationMethods.list': auth0SchemaEntry(
		'users.authenticationMethods.list',
	),
	'users.authenticationMethods.replace': auth0SchemaEntry(
		'users.authenticationMethods.replace',
	),
	'users.authenticationMethods.update': auth0SchemaEntry(
		'users.authenticationMethods.update',
	),
	'users.authenticators.delete': auth0SchemaEntry(
		'users.authenticators.delete',
	),
	'users.connectedAccounts.list': auth0SchemaEntry(
		'users.connectedAccounts.list',
	),
	'users.consentSigningKeys.delete': auth0SchemaEntry(
		'users.consentSigningKeys.delete',
	),
	'users.consentSigningKeys.getUserConsentSigningKeyByKid': auth0SchemaEntry(
		'users.consentSigningKeys.getUserConsentSigningKeyByKid',
	),
	'users.consentSigningKeys.getUserConsentSigningKeys': auth0SchemaEntry(
		'users.consentSigningKeys.getUserConsentSigningKeys',
	),
	'users.create': auth0SchemaEntry('users.create'),
	'users.delete': auth0SchemaEntry('users.delete'),
	'users.effectivePermissions.list': auth0SchemaEntry(
		'users.effectivePermissions.list',
	),
	'users.effectivePermissions.sources.effectiveRoles.list': auth0SchemaEntry(
		'users.effectivePermissions.sources.effectiveRoles.list',
	),
	'users.effectiveRoles.list': auth0SchemaEntry('users.effectiveRoles.list'),
	'users.effectiveRoles.sources.groups.list': auth0SchemaEntry(
		'users.effectiveRoles.sources.groups.list',
	),
	'users.enrollments.get': auth0SchemaEntry('users.enrollments.get'),
	'users.findByEmail': auth0SchemaEntry('users.findByEmail'),
	'users.get': auth0SchemaEntry('users.get'),
	'users.groups.list': auth0SchemaEntry('users.groups.list'),
	'users.identities.create': auth0SchemaEntry('users.identities.create'),
	'users.identities.delete': auth0SchemaEntry('users.identities.delete'),
	'users.list': auth0SchemaEntry('users.list'),
	'users.logs.list': auth0SchemaEntry('users.logs.list'),
	'users.multifactor.actions.invalidateRememberBrowser': auth0SchemaEntry(
		'users.multifactor.actions.invalidateRememberBrowser',
	),
	'users.multifactor.delete': auth0SchemaEntry('users.multifactor.delete'),
	'users.organizations.list': auth0SchemaEntry('users.organizations.list'),
	'users.permissions.create': auth0SchemaEntry('users.permissions.create'),
	'users.permissions.delete': auth0SchemaEntry('users.permissions.delete'),
	'users.permissions.list': auth0SchemaEntry('users.permissions.list'),
	'users.recoveryCodeRegeneration.create': auth0SchemaEntry(
		'users.recoveryCodeRegeneration.create',
	),
	'users.refreshTokens.delete': auth0SchemaEntry('users.refreshTokens.delete'),
	'users.refreshTokens.list': auth0SchemaEntry('users.refreshTokens.list'),
	'users.revokeAccess': auth0SchemaEntry('users.revokeAccess'),
	'users.riskAssessments.clear': auth0SchemaEntry(
		'users.riskAssessments.clear',
	),
	'users.roles.create': auth0SchemaEntry('users.roles.create'),
	'users.roles.delete': auth0SchemaEntry('users.roles.delete'),
	'users.roles.list': auth0SchemaEntry('users.roles.list'),
	'users.sessions.delete': auth0SchemaEntry('users.sessions.delete'),
	'users.sessions.list': auth0SchemaEntry('users.sessions.list'),
	'users.update': auth0SchemaEntry('users.update'),
	'verifiableCredentials.verification.templates.create': auth0SchemaEntry(
		'verifiableCredentials.verification.templates.create',
	),
	'verifiableCredentials.verification.templates.delete': auth0SchemaEntry(
		'verifiableCredentials.verification.templates.delete',
	),
	'verifiableCredentials.verification.templates.get': auth0SchemaEntry(
		'verifiableCredentials.verification.templates.get',
	),
	'verifiableCredentials.verification.templates.list': auth0SchemaEntry(
		'verifiableCredentials.verification.templates.list',
	),
	'verifiableCredentials.verification.templates.update': auth0SchemaEntry(
		'verifiableCredentials.verification.templates.update',
	),
	'workloadIdentityIssuers.create': auth0SchemaEntry(
		'workloadIdentityIssuers.create',
	),
	'workloadIdentityIssuers.delete': auth0SchemaEntry(
		'workloadIdentityIssuers.delete',
	),
	'workloadIdentityIssuers.get': auth0SchemaEntry(
		'workloadIdentityIssuers.get',
	),
	'workloadIdentityIssuers.list': auth0SchemaEntry(
		'workloadIdentityIssuers.list',
	),
	'workloadIdentityIssuers.update': auth0SchemaEntry(
		'workloadIdentityIssuers.update',
	),
} satisfies RequiredPluginEndpointSchemas<typeof auth0EndpointsNested>;

export const auth0EndpointMeta = {
	'actions.create': {
		riskLevel: 'write',
		description: 'Create an action (POST /actions/actions).',
	},
	'actions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an action (DELETE /actions/actions/{id}).',
	},
	'actions.deploy': {
		riskLevel: 'destructive',
		description: 'Deploy an action (POST /actions/actions/{id}/deploy).',
	},
	'actions.executions.get': {
		riskLevel: 'read',
		description: 'Get an execution (GET /actions/executions/{id}).',
	},
	'actions.get': {
		riskLevel: 'read',
		description: 'Get an action (GET /actions/actions/{id}).',
	},
	'actions.list': {
		riskLevel: 'read',
		description: 'Get actions (GET /actions/actions).',
	},
	'actions.modules.create': {
		riskLevel: 'write',
		description:
			'Create a new Actions Module. Early access. Requires the feature to be enabled on the tenant.',
	},
	'actions.modules.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a specific Actions Module by ID. Early access. Requires the feature to be enabled on the tenant.',
	},
	'actions.modules.get': {
		riskLevel: 'read',
		description:
			'Get a specific Actions Module by ID. Early access. Requires the feature to be enabled on the tenant.',
	},
	'actions.modules.getActionModuleActions': {
		riskLevel: 'read',
		description:
			'List all actions using an Actions Module. Early access. Requires the feature to be enabled on the tenant.',
	},
	'actions.modules.getActionModules': {
		riskLevel: 'read',
		description:
			'List Actions Modules. Early access. Requires the feature to be enabled on the tenant.',
	},
	'actions.modules.rollback': {
		riskLevel: 'write',
		description:
			'Rollback an Actions Module to a previous version. Early access. Requires the feature to be enabled on the tenant.',
	},
	'actions.modules.update': {
		riskLevel: 'write',
		description:
			'Update a specific Actions Module. Early access. Requires the feature to be enabled on the tenant.',
	},
	'actions.modules.versions.create': {
		riskLevel: 'write',
		description:
			'Create a new version of an Actions Module. Early access. Requires the feature to be enabled on the tenant.',
	},
	'actions.modules.versions.get': {
		riskLevel: 'read',
		description:
			'Get a specific version of an Actions Module. Early access. Requires the feature to be enabled on the tenant.',
	},
	'actions.modules.versions.list': {
		riskLevel: 'read',
		description:
			'List all versions of an Actions Module. Early access. Requires the feature to be enabled on the tenant.',
	},
	'actions.test': {
		riskLevel: 'write',
		description: 'Test an Action (POST /actions/actions/{id}/test).',
	},
	'actions.triggers.bindings.list': {
		riskLevel: 'read',
		description: 'Get trigger bindings.',
	},
	'actions.triggers.bindings.update': {
		riskLevel: 'write',
		description: 'Update trigger bindings.',
	},
	'actions.triggers.get': {
		riskLevel: 'read',
		description: 'Get triggers (GET /actions/triggers).',
	},
	'actions.update': {
		riskLevel: 'write',
		description: 'Update an action (PATCH /actions/actions/{id}).',
	},
	'actions.versions.deploy': {
		riskLevel: 'destructive',
		description: 'Roll back to a previous action version.',
	},
	'actions.versions.get': {
		riskLevel: 'read',
		description: 'Get a specific version of an action.',
	},
	'actions.versions.list': {
		riskLevel: 'read',
		description: "Get an action's versions.",
	},
	'agents.create': {
		riskLevel: 'write',
		description:
			'Create an agent (POST /agents). Early access. Requires the feature to be enabled on the tenant.',
	},
	'agents.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an agent (DELETE /agents/{id}). Early access. Requires the feature to be enabled on the tenant.',
	},
	'agents.get': {
		riskLevel: 'read',
		description:
			'Get an agent (GET /agents/{id}). Early access. Requires the feature to be enabled on the tenant.',
	},
	'agents.list': {
		riskLevel: 'read',
		description:
			'Get agents (GET /agents). Early access. Requires the feature to be enabled on the tenant.',
	},
	'agents.update': {
		riskLevel: 'write',
		description:
			'Update an agent (PATCH /agents/{id}). Early access. Requires the feature to be enabled on the tenant.',
	},
	'anomaly.blocks.ips.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove the blocked IP address.',
	},
	'anomaly.blocks.ips.get': {
		riskLevel: 'read',
		description: 'Check if an IP address is blocked.',
	},
	'attackProtection.botDetection.get': {
		riskLevel: 'read',
		description: 'Get Bot Detection settings.',
	},
	'attackProtection.botDetection.update': {
		riskLevel: 'write',
		description: 'Update Bot Detection settings.',
	},
	'attackProtection.breachedPasswordDetection.get': {
		riskLevel: 'read',
		description: 'Get Breached Password Detection settings.',
	},
	'attackProtection.breachedPasswordDetection.update': {
		riskLevel: 'write',
		description: 'Update Breached Password Detection settings.',
	},
	'attackProtection.bruteForceProtection.get': {
		riskLevel: 'read',
		description: 'Get Brute-force settings.',
	},
	'attackProtection.bruteForceProtection.update': {
		riskLevel: 'write',
		description: 'Update Brute-force settings.',
	},
	'attackProtection.captcha.get': {
		riskLevel: 'read',
		description: 'Get the CAPTCHA configuration for a tenant.',
	},
	'attackProtection.captcha.update': {
		riskLevel: 'write',
		description: 'Partial Update for CAPTCHA Configuration.',
	},
	'attackProtection.phoneProviderProtection.get': {
		riskLevel: 'read',
		description: 'Get Phone Provider Protection settings.',
	},
	'attackProtection.phoneProviderProtection.update': {
		riskLevel: 'write',
		description: 'Update Phone Provider Protection settings.',
	},
	'attackProtection.suspiciousIpThrottling.get': {
		riskLevel: 'read',
		description: 'Get Suspicious IP Throttling settings.',
	},
	'attackProtection.suspiciousIpThrottling.update': {
		riskLevel: 'write',
		description: 'Update Suspicious IP Throttling settings.',
	},
	'branding.list': {
		riskLevel: 'read',
		description: 'Get branding settings.',
	},
	'branding.phone.providers.create': {
		riskLevel: 'write',
		description: 'Configure the phone provider.',
	},
	'branding.phone.providers.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a Phone Provider.',
	},
	'branding.phone.providers.getBrandingPhoneProviders': {
		riskLevel: 'read',
		description: 'Get a list of phone providers.',
	},
	'branding.phone.providers.getPhoneProvider': {
		riskLevel: 'read',
		description: 'Get a phone provider.',
	},
	'branding.phone.providers.try': {
		riskLevel: 'destructive',
		description: 'Send a test phone notification for the configured provider.',
	},
	'branding.phone.providers.update': {
		riskLevel: 'write',
		description: 'Update the phone provider.',
	},
	'branding.phone.templates.create': {
		riskLevel: 'write',
		description: 'Create a phone notification template.',
	},
	'branding.phone.templates.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a phone notification template.',
	},
	'branding.phone.templates.getPhoneTemplate': {
		riskLevel: 'read',
		description: 'Get a phone notification template.',
	},
	'branding.phone.templates.getPhoneTemplates': {
		riskLevel: 'read',
		description: 'Get a list of phone notification templates.',
	},
	'branding.phone.templates.reset.update': {
		riskLevel: 'destructive',
		description: 'Resets a phone notification template values.',
	},
	'branding.phone.templates.try': {
		riskLevel: 'destructive',
		description: 'Send a test phone notification for the configured template.',
	},
	'branding.phone.templates.update': {
		riskLevel: 'write',
		description: 'Update a phone notification template.',
	},
	'branding.templates.universalLogin.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete template for New Universal Login Experience.',
	},
	'branding.templates.universalLogin.get': {
		riskLevel: 'read',
		description: 'Get template for New Universal Login Experience.',
	},
	'branding.templates.universalLogin.replace': {
		riskLevel: 'write',
		description: 'Set template for New Universal Login Experience.',
	},
	'branding.themes.create': {
		riskLevel: 'write',
		description: 'Create branding theme.',
	},
	'branding.themes.default.get': {
		riskLevel: 'read',
		description: 'Get default branding theme.',
	},
	'branding.themes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete branding theme.',
	},
	'branding.themes.get': {
		riskLevel: 'read',
		description: 'Get branding theme (GET /branding/themes/{themeId}).',
	},
	'branding.themes.update': {
		riskLevel: 'write',
		description: 'Update branding theme.',
	},
	'branding.update': {
		riskLevel: 'write',
		description: 'Update branding settings.',
	},
	'clientGrants.create': {
		riskLevel: 'write',
		description: 'Create client grant (POST /client-grants).',
	},
	'clientGrants.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete client grant (DELETE /client-grants/{id}).',
	},
	'clientGrants.get': {
		riskLevel: 'read',
		description: 'Get client grant (GET /client-grants/{id}).',
	},
	'clientGrants.list': {
		riskLevel: 'read',
		description: 'Get client grants (GET /client-grants).',
	},
	'clientGrants.organizations.list': {
		riskLevel: 'read',
		description: 'Get the organizations associated to a client grant.',
	},
	'clientGrants.search': {
		riskLevel: 'read',
		description:
			'Search client grants. Early access. Requires the feature to be enabled on the tenant.',
	},
	'clientGrants.update': {
		riskLevel: 'write',
		description: 'Update client grant (PATCH /client-grants/{id}).',
	},
	'clientProfiles.create': {
		riskLevel: 'write',
		description:
			'Create a client profile. Early access. Requires the feature to be enabled on the tenant.',
	},
	'clientProfiles.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a client profile. Early access. Requires the feature to be enabled on the tenant.',
	},
	'clientProfiles.get': {
		riskLevel: 'read',
		description:
			'Get a client profile. Early access. Requires the feature to be enabled on the tenant.',
	},
	'clientProfiles.list': {
		riskLevel: 'read',
		description:
			'List client profiles. Early access. Requires the feature to be enabled on the tenant.',
	},
	'clientProfiles.update': {
		riskLevel: 'write',
		description:
			'Update a client profile. Early access. Requires the feature to be enabled on the tenant.',
	},
	'clients.cimd.preview.create': {
		riskLevel: 'write',
		description: 'Preview and validate Client ID Metadata Document.',
	},
	'clients.cimd.register.create': {
		riskLevel: 'write',
		description: 'Register or update a CIMD client via metadata URI.',
	},
	'clients.connections.list': {
		riskLevel: 'read',
		description: 'Get enabled connections for a client.',
	},
	'clients.create': {
		riskLevel: 'write',
		description: 'Create a client (POST /clients).',
	},
	'clients.credentials.create': {
		riskLevel: 'write',
		description: 'Create a client credential.',
	},
	'clients.credentials.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a client credential.',
	},
	'clients.credentials.getCredentials': {
		riskLevel: 'read',
		description: 'Get client credentials.',
	},
	'clients.credentials.getCredentialsByCredentialId': {
		riskLevel: 'read',
		description: 'Get client credential details.',
	},
	'clients.credentials.update': {
		riskLevel: 'write',
		description: 'Update a client credential.',
	},
	'clients.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a client (DELETE /clients/{id}).',
	},
	'clients.get': {
		riskLevel: 'read',
		description: 'Get client by ID (GET /clients/{id}).',
	},
	'clients.list': {
		riskLevel: 'read',
		description: 'Get clients (GET /clients).',
	},
	'clients.rotateSecret': {
		riskLevel: 'destructive',
		description: 'Rotate a client secret.',
	},
	'clients.search': {
		riskLevel: 'read',
		description:
			'Search clients using SCIM or Lucene filter syntax. Early access. Requires the feature to be enabled on the tenant.',
	},
	'clients.update': {
		riskLevel: 'write',
		description: 'Update a client (PATCH /clients/{id}).',
	},
	'connectionProfiles.create': {
		riskLevel: 'write',
		description: 'Create a connection profile.',
	},
	'connectionProfiles.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Connection Profile.',
	},
	'connectionProfiles.get': {
		riskLevel: 'read',
		description: 'Get Connection Profile.',
	},
	'connectionProfiles.list': {
		riskLevel: 'read',
		description: 'Get Connection Profiles.',
	},
	'connectionProfiles.templates.getConnectionProfileTemplate': {
		riskLevel: 'read',
		description: 'Get Connection Profile Template.',
	},
	'connectionProfiles.templates.getConnectionProfileTemplates': {
		riskLevel: 'read',
		description: 'Get Connection Profile Templates.',
	},
	'connectionProfiles.update': {
		riskLevel: 'write',
		description: 'Modify a Connection Profile.',
	},
	'connections.clients.list': {
		riskLevel: 'read',
		description: 'Get enabled clients for a connection.',
	},
	'connections.clients.update': {
		riskLevel: 'write',
		description: 'Update enabled clients for a connection.',
	},
	'connections.create': {
		riskLevel: 'write',
		description: 'Create a connection (POST /connections).',
	},
	'connections.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a connection (DELETE /connections/{id}).',
	},
	'connections.directoryProvisioning.create': {
		riskLevel: 'write',
		description: 'Create a directory provisioning configuration.',
	},
	'connections.directoryProvisioning.defaultMapping.get': {
		riskLevel: 'read',
		description:
			"Get a connection's default directory provisioning attribute mapping.",
	},
	'connections.directoryProvisioning.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a directory provisioning configuration.',
	},
	'connections.directoryProvisioning.get': {
		riskLevel: 'read',
		description: 'Get a directory provisioning configuration.',
	},
	'connections.directoryProvisioning.synchronizations.create': {
		riskLevel: 'write',
		description: 'Request an on-demand synchronization of the directory.',
	},
	'connections.directoryProvisioning.synchronizedGroups.create': {
		riskLevel: 'write',
		description:
			'Add synchronized group selections to a directory provisioning configuration.',
	},
	'connections.directoryProvisioning.synchronizedGroups.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete synchronized group selections for a directory provisioning configuration.',
	},
	'connections.directoryProvisioning.synchronizedGroups.list': {
		riskLevel: 'read',
		description:
			'Get synchronized groups for a directory provisioning configuration.',
	},
	'connections.directoryProvisioning.synchronizedGroups.replace': {
		riskLevel: 'write',
		description:
			'Create or replace synchronized group selections for a directory provisioning configuration.',
	},
	'connections.directoryProvisioning.update': {
		riskLevel: 'write',
		description: 'Patch a directory provisioning configuration.',
	},
	'connections.get': {
		riskLevel: 'read',
		description: 'Get a connection (GET /connections/{id}).',
	},
	'connections.getStatus': {
		riskLevel: 'read',
		description: 'Check connection status.',
	},
	'connections.keys.create': {
		riskLevel: 'write',
		description: 'Create connection keys.',
	},
	'connections.keys.get': {
		riskLevel: 'read',
		description: 'Get connection keys (GET /connections/{id}/keys).',
	},
	'connections.keys.rotate': {
		riskLevel: 'destructive',
		description: 'Rotate connection keys.',
	},
	'connections.list': {
		riskLevel: 'read',
		description: 'Get all connections (GET /connections).',
	},
	'connections.scimConfiguration.create': {
		riskLevel: 'write',
		description: 'Create a SCIM configuration.',
	},
	'connections.scimConfiguration.defaultMapping.get': {
		riskLevel: 'read',
		description: "Get a connection's default SCIM mapping.",
	},
	'connections.scimConfiguration.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: "Delete a connection's SCIM configuration.",
	},
	'connections.scimConfiguration.get': {
		riskLevel: 'read',
		description: "Get a connection's SCIM configuration.",
	},
	'connections.scimConfiguration.tokens.create': {
		riskLevel: 'write',
		description:
			'Create a SCIM Token (POST /connections/{id}/scim-configuration/tokens).',
	},
	'connections.scimConfiguration.tokens.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: "Delete a connection's SCIM token.",
	},
	'connections.scimConfiguration.tokens.get': {
		riskLevel: 'read',
		description: "Get a connection's SCIM tokens.",
	},
	'connections.scimConfiguration.update': {
		riskLevel: 'write',
		description: "Patch a connection's SCIM configuration.",
	},
	'connections.update': {
		riskLevel: 'write',
		description: 'Update a connection (PATCH /connections/{id}).',
	},
	'connections.users.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a connection user.',
	},
	'connectionsDirectoryProvisionings.list': {
		riskLevel: 'read',
		description: 'Get a list of directory provisioning configurations.',
	},
	'connectionsScimConfigurations.list': {
		riskLevel: 'read',
		description: 'Get a list of SCIM configurations.',
	},
	'customDomains.create': {
		riskLevel: 'write',
		description: 'Configure a new custom domain.',
	},
	'customDomains.default.get': {
		riskLevel: 'read',
		description: 'Get the default domain.',
	},
	'customDomains.default.update': {
		riskLevel: 'write',
		description: 'Update the default custom domain for the tenant.',
	},
	'customDomains.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete custom domain configuration.',
	},
	'customDomains.get': {
		riskLevel: 'read',
		description: 'Get custom domain configuration.',
	},
	'customDomains.list': {
		riskLevel: 'read',
		description: 'Get custom domains configurations.',
	},
	'customDomains.test': {
		riskLevel: 'write',
		description: 'Test a custom domain.',
	},
	'customDomains.update': {
		riskLevel: 'write',
		description: 'Update custom domain configuration.',
	},
	'customDomains.verify': {
		riskLevel: 'write',
		description: 'Verify a custom domain.',
	},
	'deviceCredentials.create': {
		riskLevel: 'write',
		description: 'Create a device public key credential.',
	},
	'deviceCredentials.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a device credential.',
	},
	'deviceCredentials.list': {
		riskLevel: 'read',
		description: 'Retrieve device credentials.',
	},
	'emailTemplates.create': {
		riskLevel: 'write',
		description: 'Create an email template.',
	},
	'emailTemplates.get': {
		riskLevel: 'read',
		description: 'Get an email template.',
	},
	'emailTemplates.replace': {
		riskLevel: 'write',
		description: 'Update an email template.',
	},
	'emailTemplates.update': {
		riskLevel: 'write',
		description: 'Patch an email template.',
	},
	'emails.provider.create': {
		riskLevel: 'write',
		description: 'Configure email provider.',
	},
	'emails.provider.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete email provider.',
	},
	'emails.provider.get': {
		riskLevel: 'read',
		description: 'Get email provider (GET /emails/provider).',
	},
	'emails.provider.update': {
		riskLevel: 'write',
		description: 'Update email provider.',
	},
	'eventStreams.create': {
		riskLevel: 'write',
		description: 'Create an event stream.',
	},
	'eventStreams.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an event stream.',
	},
	'eventStreams.deliveries.get': {
		riskLevel: 'read',
		description: "Get a specific event's delivery history.",
	},
	'eventStreams.deliveries.list': {
		riskLevel: 'read',
		description: "Get this event stream's delivery history.",
	},
	'eventStreams.get': {
		riskLevel: 'read',
		description: 'Get an event stream by ID.',
	},
	'eventStreams.list': {
		riskLevel: 'read',
		description: 'Get event streams (GET /event-streams).',
	},
	'eventStreams.postRedeliver': {
		riskLevel: 'destructive',
		description: 'Redeliver failed events.',
	},
	'eventStreams.postRedeliverByEventId': {
		riskLevel: 'destructive',
		description: 'Redeliver a single failed event by ID.',
	},
	'eventStreams.test': {
		riskLevel: 'destructive',
		description: 'Send a test event to an event stream.',
	},
	'eventStreams.update': {
		riskLevel: 'write',
		description: 'Update an event stream.',
	},
	'experimentation.experiments.advanceRamp': {
		riskLevel: 'write',
		description:
			'Advance the rollout level of a ramp experiment. Early access. Requires the feature to be enabled on the tenant.',
	},
	'experimentation.experiments.create': {
		riskLevel: 'write',
		description:
			'Create an experiment for the Experiment Center. Early access. Requires the feature to be enabled on the tenant.',
	},
	'experimentation.experiments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an experiment. Early access. Requires the feature to be enabled on the tenant.',
	},
	'experimentation.experiments.get': {
		riskLevel: 'read',
		description:
			'Get an experiment by ID. Early access. Requires the feature to be enabled on the tenant.',
	},
	'experimentation.experiments.list': {
		riskLevel: 'read',
		description:
			'List experiments for the tenant. Early access. Requires the feature to be enabled on the tenant.',
	},
	'experimentation.experiments.update': {
		riskLevel: 'write',
		description:
			'Update an experiment. Early access. Requires the feature to be enabled on the tenant.',
	},
	'experimentation.experiments.validate': {
		riskLevel: 'write',
		description:
			'Validate an experiment. Early access. Requires the feature to be enabled on the tenant.',
	},
	'experimentation.featureFlags.create': {
		riskLevel: 'write',
		description:
			'Create a feature flag for the Experiment Center. Early access. Requires the feature to be enabled on the tenant.',
	},
	'experimentation.featureFlags.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a feature flag. Early access. Requires the feature to be enabled on the tenant.',
	},
	'experimentation.featureFlags.get': {
		riskLevel: 'read',
		description:
			'Get a feature flag by ID. Early access. Requires the feature to be enabled on the tenant.',
	},
	'experimentation.featureFlags.list': {
		riskLevel: 'read',
		description:
			'List feature flags for the tenant. Early access. Requires the feature to be enabled on the tenant.',
	},
	'experimentation.featureFlags.update': {
		riskLevel: 'write',
		description:
			'Update a feature flag. Early access. Requires the feature to be enabled on the tenant.',
	},
	'experimentation.featureFlags.variations.create': {
		riskLevel: 'write',
		description:
			'Create a variation for a feature flag. Early access. Requires the feature to be enabled on the tenant.',
	},
	'experimentation.featureFlags.variations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a variation (DELETE /experimentation/feature-flags/{id}/variations/{vid}). Early access. Requires the feature to be enabled on the tenant.',
	},
	'experimentation.featureFlags.variations.get': {
		riskLevel: 'read',
		description:
			'Get a variation by ID. Early access. Requires the feature to be enabled on the tenant.',
	},
	'experimentation.featureFlags.variations.list': {
		riskLevel: 'read',
		description:
			'List all variations for a feature flag. Early access. Requires the feature to be enabled on the tenant.',
	},
	'experimentation.featureFlags.variations.update': {
		riskLevel: 'write',
		description:
			'Update a variation (PATCH /experimentation/feature-flags/{id}/variations/{vid}). Early access. Requires the feature to be enabled on the tenant.',
	},
	'experimentation.segments.create': {
		riskLevel: 'write',
		description:
			'Create a segment for the Experiment Center. Early access. Requires the feature to be enabled on the tenant.',
	},
	'experimentation.segments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a segment (DELETE /experimentation/segments/{id}). Early access. Requires the feature to be enabled on the tenant.',
	},
	'experimentation.segments.get': {
		riskLevel: 'read',
		description:
			'Get a segment by ID (GET /experimentation/segments/{id}). Early access. Requires the feature to be enabled on the tenant.',
	},
	'experimentation.segments.list': {
		riskLevel: 'read',
		description:
			'List segments for the tenant. Early access. Requires the feature to be enabled on the tenant.',
	},
	'experimentation.segments.update': {
		riskLevel: 'write',
		description:
			'Update a segment (PATCH /experimentation/segments/{id}). Early access. Requires the feature to be enabled on the tenant.',
	},
	'flows.create': {
		riskLevel: 'write',
		description: 'Create a flow (POST /flows).',
	},
	'flows.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a flow (DELETE /flows/{id}).',
	},
	'flows.executions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a flow execution.',
	},
	'flows.executions.get': {
		riskLevel: 'read',
		description: 'Get a flow execution.',
	},
	'flows.executions.list': {
		riskLevel: 'read',
		description: 'Get flow executions (GET /flows/{flow_id}/executions).',
	},
	'flows.get': {
		riskLevel: 'read',
		description: 'Get a flow (GET /flows/{id}).',
	},
	'flows.list': {
		riskLevel: 'read',
		description: 'Get flows (GET /flows).',
	},
	'flows.update': {
		riskLevel: 'write',
		description: 'Update a flow (PATCH /flows/{id}).',
	},
	'flows.vault.connections.create': {
		riskLevel: 'write',
		description: 'Create a Flows Vault connection.',
	},
	'flows.vault.connections.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Flows Vault connection.',
	},
	'flows.vault.connections.get': {
		riskLevel: 'read',
		description: 'Get a Flows Vault connection.',
	},
	'flows.vault.connections.list': {
		riskLevel: 'read',
		description: 'Get Flows Vault connection list.',
	},
	'flows.vault.connections.update': {
		riskLevel: 'write',
		description: 'Update a Flows Vault connection.',
	},
	'forms.create': {
		riskLevel: 'write',
		description: 'Create a form (POST /forms).',
	},
	'forms.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a form (DELETE /forms/{id}).',
	},
	'forms.get': {
		riskLevel: 'read',
		description: 'Get a form (GET /forms/{id}).',
	},
	'forms.list': {
		riskLevel: 'read',
		description: 'Get forms (GET /forms).',
	},
	'forms.update': {
		riskLevel: 'write',
		description: 'Update a form (PATCH /forms/{id}).',
	},
	'grants.deleteGrantsById': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a grant by id.',
	},
	'grants.deleteGrantsByUserId': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a grant by user_id.',
	},
	'grants.list': {
		riskLevel: 'read',
		description: 'Get grants (GET /grants).',
	},
	'groups.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Group (DELETE /groups/{id}).',
	},
	'groups.get': {
		riskLevel: 'read',
		description: 'Get a Group (GET /groups/{id}).',
	},
	'groups.list': {
		riskLevel: 'read',
		description: 'Get all Groups (GET /groups).',
	},
	'groups.members.list': {
		riskLevel: 'read',
		description: 'Get Group Members (GET /groups/{id}/members).',
	},
	'groups.roles.create': {
		riskLevel: 'write',
		description: 'Assign roles to a group.',
	},
	'groups.roles.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove roles from a group.',
	},
	'groups.roles.list': {
		riskLevel: 'read',
		description: "Get a group's roles (GET /groups/{id}/roles).",
	},
	'guardian.enrollments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a multi-factor authentication enrollment.',
	},
	'guardian.enrollments.get': {
		riskLevel: 'read',
		description: 'Get a multi-factor authentication enrollment.',
	},
	'guardian.enrollments.ticket.create': {
		riskLevel: 'write',
		description: 'Create a multi-factor authentication enrollment ticket.',
	},
	'guardian.factors.duo.settings.get': {
		riskLevel: 'read',
		description: 'Get DUO Configuration.',
	},
	'guardian.factors.duo.settings.replace': {
		riskLevel: 'write',
		description: 'Set the DUO Configuration.',
	},
	'guardian.factors.duo.settings.update': {
		riskLevel: 'write',
		description: 'Update the DUO Configuration.',
	},
	'guardian.factors.email.settings.get': {
		riskLevel: 'read',
		description: 'Get Email Factor Settings.',
	},
	'guardian.factors.email.settings.replace': {
		riskLevel: 'write',
		description: 'Set the Email Factor Settings.',
	},
	'guardian.factors.get': {
		riskLevel: 'read',
		description: 'Get Factors and multi-factor authentication details.',
	},
	'guardian.factors.phone.messageTypes.get': {
		riskLevel: 'read',
		description: 'Get Enabled Phone Factors.',
	},
	'guardian.factors.phone.messageTypes.replace': {
		riskLevel: 'write',
		description: 'Update the Enabled Phone Factors.',
	},
	'guardian.factors.phone.providers.twilio.get': {
		riskLevel: 'read',
		description: 'Get Twilio configuration.',
	},
	'guardian.factors.phone.providers.twilio.replace': {
		riskLevel: 'write',
		description: 'Update Twilio configuration.',
	},
	'guardian.factors.phone.selectedProvider.get': {
		riskLevel: 'read',
		description: 'Get phone provider configuration.',
	},
	'guardian.factors.phone.selectedProvider.replace': {
		riskLevel: 'write',
		description: 'Update phone provider configuration.',
	},
	'guardian.factors.phone.settings.get': {
		riskLevel: 'read',
		description: 'Get Phone Factor Settings.',
	},
	'guardian.factors.phone.settings.replace': {
		riskLevel: 'write',
		description: 'Set the Phone Factor Settings.',
	},
	'guardian.factors.phone.templates.get': {
		riskLevel: 'read',
		description: 'Get Enrollment and Verification Phone Templates.',
	},
	'guardian.factors.phone.templates.replace': {
		riskLevel: 'write',
		description: 'Update Enrollment and Verification Phone Templates.',
	},
	'guardian.factors.pushNotification.providers.apns.get': {
		riskLevel: 'read',
		description: 'Get APNS push notification configuration.',
	},
	'guardian.factors.pushNotification.providers.apns.replace': {
		riskLevel: 'write',
		description: 'Update APNS configuration.',
	},
	'guardian.factors.pushNotification.providers.apns.update': {
		riskLevel: 'write',
		description: 'Update APNs provider configuration.',
	},
	'guardian.factors.pushNotification.providers.fcm.replace': {
		riskLevel: 'write',
		description: 'Overwrite FCM configuration.',
	},
	'guardian.factors.pushNotification.providers.fcm.update': {
		riskLevel: 'write',
		description: 'Updates FCM configuration.',
	},
	'guardian.factors.pushNotification.providers.fcmv1.replace': {
		riskLevel: 'write',
		description: 'Overwrite FCMV1 configuration.',
	},
	'guardian.factors.pushNotification.providers.fcmv1.update': {
		riskLevel: 'write',
		description: 'Updates FCMV1 configuration.',
	},
	'guardian.factors.pushNotification.providers.sns.get': {
		riskLevel: 'read',
		description: 'Get AWS SNS configuration.',
	},
	'guardian.factors.pushNotification.providers.sns.replace': {
		riskLevel: 'write',
		description: 'Configure AWS SNS configuration.',
	},
	'guardian.factors.pushNotification.providers.sns.update': {
		riskLevel: 'write',
		description: 'Update AWS SNS configuration.',
	},
	'guardian.factors.pushNotification.selectedProvider.get': {
		riskLevel: 'read',
		description: 'Get push notification provider.',
	},
	'guardian.factors.pushNotification.selectedProvider.replace': {
		riskLevel: 'write',
		description: 'Update Push Notification configuration.',
	},
	'guardian.factors.replace': {
		riskLevel: 'write',
		description: 'Update multi-factor authentication type.',
	},
	'guardian.factors.sms.providers.twilio.get': {
		riskLevel: 'read',
		description: 'Get Twilio SMS configuration.',
	},
	'guardian.factors.sms.providers.twilio.replace': {
		riskLevel: 'write',
		description: 'Update Twilio SMS configuration.',
	},
	'guardian.factors.sms.selectedProvider.get': {
		riskLevel: 'read',
		description: 'Get SMS configuration.',
	},
	'guardian.factors.sms.selectedProvider.replace': {
		riskLevel: 'write',
		description: 'Update SMS configuration.',
	},
	'guardian.factors.sms.templates.get': {
		riskLevel: 'read',
		description: 'Get SMS enrollment and verification templates.',
	},
	'guardian.factors.sms.templates.replace': {
		riskLevel: 'write',
		description: 'Update SMS enrollment and verification templates.',
	},
	'guardian.policies.get': {
		riskLevel: 'read',
		description: 'Get multi-factor authentication policies.',
	},
	'guardian.policies.replace': {
		riskLevel: 'write',
		description: 'Update multi-factor authentication policies.',
	},
	'guardian.settings.get': {
		riskLevel: 'read',
		description: 'Get Guardian Settings.',
	},
	'guardian.settings.replace': {
		riskLevel: 'write',
		description: 'Set the Guardian Settings.',
	},
	'jobs.errors.get': {
		riskLevel: 'read',
		description: 'Get job error details.',
	},
	'jobs.get': {
		riskLevel: 'read',
		description: 'Get a job (GET /jobs/{id}).',
	},
	'jobs.usersExports.create': {
		riskLevel: 'write',
		description: 'Create export users job.',
	},
	'jobs.usersImports.create': {
		riskLevel: 'destructive',
		description: 'Create import users job.',
	},
	'jobs.verificationEmail.create': {
		riskLevel: 'destructive',
		description: 'Send an email address verification email.',
	},
	'keys.customSigning.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete custom signing keys.',
	},
	'keys.customSigning.get': {
		riskLevel: 'read',
		description: 'Get custom signing keys.',
	},
	'keys.customSigning.replace': {
		riskLevel: 'write',
		description: 'Create or replace custom signing keys.',
	},
	'keys.encryption.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete the encryption key by its key id.',
	},
	'keys.encryption.get': {
		riskLevel: 'read',
		description: 'Get the encryption key by its key id.',
	},
	'keys.encryption.list': {
		riskLevel: 'read',
		description: 'Get all encryption keys.',
	},
	'keys.encryption.postEncryption': {
		riskLevel: 'write',
		description: 'Create the new encryption key.',
	},
	'keys.encryption.postEncryptionKey': {
		riskLevel: 'destructive',
		description: 'Import the encryption key.',
	},
	'keys.encryption.rekey.create': {
		riskLevel: 'write',
		description: 'Rekey the key hierarchy.',
	},
	'keys.encryption.wrappingKey.create': {
		riskLevel: 'write',
		description: 'Create the public wrapping key.',
	},
	'keys.networkAcls.create': {
		riskLevel: 'write',
		description:
			'Create a Network ACL key. Early access. Requires the feature to be enabled on the tenant.',
	},
	'keys.networkAcls.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a Network ACL key. Early access. Requires the feature to be enabled on the tenant.',
	},
	'keys.networkAcls.getAllKeysNetworkAcls': {
		riskLevel: 'read',
		description:
			'Get all Network ACL keys. Early access. Requires the feature to be enabled on the tenant.',
	},
	'keys.networkAcls.getKeysNetworkAcls': {
		riskLevel: 'read',
		description:
			'Get a Network ACL Key. Early access. Requires the feature to be enabled on the tenant.',
	},
	'keys.signing.getSigningKey': {
		riskLevel: 'read',
		description: 'Get an Application Signing Key by its key id.',
	},
	'keys.signing.getSigningKeys': {
		riskLevel: 'read',
		description: 'Get all Application Signing Keys.',
	},
	'keys.signing.revoke.replace': {
		riskLevel: 'destructive',
		description: 'Revoke an Application Signing Key by its key id.',
	},
	'keys.signing.rotate': {
		riskLevel: 'destructive',
		description: 'Rotate the Application Signing Key.',
	},
	'logStreams.create': {
		riskLevel: 'write',
		description: 'Create a log stream (POST /log-streams).',
	},
	'logStreams.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete log stream (DELETE /log-streams/{id}).',
	},
	'logStreams.get': {
		riskLevel: 'read',
		description: 'Get log stream by ID.',
	},
	'logStreams.list': {
		riskLevel: 'read',
		description: 'Get log streams (GET /log-streams).',
	},
	'logStreams.update': {
		riskLevel: 'write',
		description: 'Update a log stream (PATCH /log-streams/{id}).',
	},
	'logs.get': {
		riskLevel: 'read',
		description: 'Get a log event by id.',
	},
	'logs.list': {
		riskLevel: 'read',
		description: 'Search log events (GET /logs).',
	},
	'networkAcls.create': {
		riskLevel: 'write',
		description: 'Create Access Control List.',
	},
	'networkAcls.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Access Control List.',
	},
	'networkAcls.get': {
		riskLevel: 'read',
		description: 'Get a specific access control list entry for a tenant.',
	},
	'networkAcls.list': {
		riskLevel: 'read',
		description: 'Get all access control list entries for a tenant.',
	},
	'networkAcls.replace': {
		riskLevel: 'write',
		description: 'Update Access Control List.',
	},
	'networkAcls.update': {
		riskLevel: 'write',
		description: 'Partial Update for an Access Control List.',
	},
	'organizations.clientGrants.create': {
		riskLevel: 'write',
		description: 'Associate a client grant with an organization.',
	},
	'organizations.clientGrants.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a client grant from an organization.',
	},
	'organizations.clientGrants.list': {
		riskLevel: 'read',
		description: 'Get client grants associated to an organization.',
	},
	'organizations.clients.create': {
		riskLevel: 'write',
		description:
			'Associate clients with an organization. Early access. Requires the feature to be enabled on the tenant.',
	},
	'organizations.clients.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Remove client associations from an organization. Early access. Requires the feature to be enabled on the tenant.',
	},
	'organizations.clients.get': {
		riskLevel: 'read',
		description:
			'Get an organization client association. Early access. Requires the feature to be enabled on the tenant.',
	},
	'organizations.clients.list': {
		riskLevel: 'read',
		description:
			'List organization client associations. Early access. Requires the feature to be enabled on the tenant.',
	},
	'organizations.clients.update': {
		riskLevel: 'write',
		description:
			'Update an organization client association. Early access. Requires the feature to be enabled on the tenant.',
	},
	'organizations.connections.create': {
		riskLevel: 'write',
		description:
			'Add a connection to an organization. Early access. Requires the feature to be enabled on the tenant.',
	},
	'organizations.connections.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a connection from an organization. Early access. Requires the feature to be enabled on the tenant.',
	},
	'organizations.connections.get': {
		riskLevel: 'read',
		description:
			'Get a specific connection associated with an organization. Early access. Requires the feature to be enabled on the tenant.',
	},
	'organizations.connections.list': {
		riskLevel: 'read',
		description:
			'Get connections associated with an organization. Early access. Requires the feature to be enabled on the tenant.',
	},
	'organizations.connections.update': {
		riskLevel: 'write',
		description:
			'Update a connection for an organization. Early access. Requires the feature to be enabled on the tenant.',
	},
	'organizations.create': {
		riskLevel: 'write',
		description: 'Create an Organization.',
	},
	'organizations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete organization (DELETE /organizations/{id}).',
	},
	'organizations.discoveryDomains.create': {
		riskLevel: 'write',
		description: 'Create an organization discovery domain.',
	},
	'organizations.discoveryDomains.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an organization discovery domain.',
	},
	'organizations.discoveryDomains.get': {
		riskLevel: 'read',
		description: 'Retrieve an organization discovery domain by ID.',
	},
	'organizations.discoveryDomains.list': {
		riskLevel: 'read',
		description: 'Retrieve all organization discovery domains.',
	},
	'organizations.discoveryDomains.name.get': {
		riskLevel: 'read',
		description: 'Retrieve an organization discovery domain by domain name.',
	},
	'organizations.discoveryDomains.update': {
		riskLevel: 'write',
		description: 'Update an organization discovery domain.',
	},
	'organizations.enabledConnections.create': {
		riskLevel: 'write',
		description: 'Add connections to an organization.',
	},
	'organizations.enabledConnections.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete connections from an organization.',
	},
	'organizations.enabledConnections.get': {
		riskLevel: 'read',
		description: 'Get an enabled connection for an organization.',
	},
	'organizations.enabledConnections.list': {
		riskLevel: 'read',
		description: 'Get connections enabled for an organization.',
	},
	'organizations.enabledConnections.update': {
		riskLevel: 'write',
		description: 'Update the Connection of an Organization.',
	},
	'organizations.get': {
		riskLevel: 'read',
		description: 'Get organization (GET /organizations/{id}).',
	},
	'organizations.groups.list': {
		riskLevel: 'read',
		description: 'List the groups that are assigned to the organization.',
	},
	'organizations.groups.roles.create': {
		riskLevel: 'write',
		description: 'Assign roles to a group in an organization context.',
	},
	'organizations.groups.roles.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove roles assigned to a group in an organization context.',
	},
	'organizations.groups.roles.list': {
		riskLevel: 'read',
		description:
			'List the roles assigned to a group in the context of an organization.',
	},
	'organizations.invitations.create': {
		riskLevel: 'write',
		description: 'Create invitations to an organization.',
	},
	'organizations.invitations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an invitation to an Organization.',
	},
	'organizations.invitations.get': {
		riskLevel: 'read',
		description: 'Get a specific invitation to an Organization.',
	},
	'organizations.invitations.list': {
		riskLevel: 'read',
		description: 'Get invitations to an organization.',
	},
	'organizations.list': {
		riskLevel: 'read',
		description: 'Get organizations (GET /organizations).',
	},
	'organizations.members.create': {
		riskLevel: 'write',
		description: 'Add members to an organization.',
	},
	'organizations.members.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete members from an organization.',
	},
	'organizations.members.effectiveRoles.list': {
		riskLevel: 'read',
		description: 'List organization member effective roles.',
	},
	'organizations.members.effectiveRoles.sources.groups.list': {
		riskLevel: 'read',
		description: 'List organization member role group sources.',
	},
	'organizations.members.list': {
		riskLevel: 'read',
		description: 'Get members who belong to an organization.',
	},
	'organizations.members.roles.create': {
		riskLevel: 'write',
		description: 'Assign user roles to an Organization member.',
	},
	'organizations.members.roles.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete user roles from an Organization member.',
	},
	'organizations.members.roles.list': {
		riskLevel: 'read',
		description: 'Get user roles assigned to an Organization member.',
	},
	'organizations.name.get': {
		riskLevel: 'read',
		description: 'Get organization by name.',
	},
	'organizations.roles.groups.list': {
		riskLevel: 'read',
		description:
			'List the groups assigned to a role in the context of an organization. Early access. Requires the feature to be enabled on the tenant.',
	},
	'organizations.roles.members.list': {
		riskLevel: 'read',
		description:
			'List the members assigned to a role in the context of an organization. Early access. Requires the feature to be enabled on the tenant.',
	},
	'organizations.search': {
		riskLevel: 'read',
		description:
			'Search organizations. Early access. Requires the feature to be enabled on the tenant.',
	},
	'organizations.update': {
		riskLevel: 'write',
		description: 'Modify an Organization.',
	},
	'portals.create': {
		riskLevel: 'write',
		description:
			'Create a portal (POST /portals). Early access. Requires the feature to be enabled on the tenant.',
	},
	'portals.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a portal (DELETE /portals/{id}). Early access. Requires the feature to be enabled on the tenant.',
	},
	'portals.get': {
		riskLevel: 'read',
		description:
			'Get a portal (GET /portals/{id}). Early access. Requires the feature to be enabled on the tenant.',
	},
	'portals.list': {
		riskLevel: 'read',
		description:
			'Retrieve all portals. Early access. Requires the feature to be enabled on the tenant.',
	},
	'portals.update': {
		riskLevel: 'write',
		description:
			'Update a portal (PATCH /portals/{id}). Early access. Requires the feature to be enabled on the tenant.',
	},
	'prompts.customText.get': {
		riskLevel: 'read',
		description: 'Get custom text for a prompt.',
	},
	'prompts.customText.replace': {
		riskLevel: 'write',
		description: 'Set custom text for a specific prompt.',
	},
	'prompts.list': {
		riskLevel: 'read',
		description: 'Get prompt settings (GET /prompts).',
	},
	'prompts.partials.get': {
		riskLevel: 'read',
		description: 'Get partials for a prompt.',
	},
	'prompts.partials.replace': {
		riskLevel: 'write',
		description: 'Set partials for a prompt.',
	},
	'prompts.rendering.list': {
		riskLevel: 'read',
		description: 'Get render setting configurations for all screens.',
	},
	'prompts.rendering.update': {
		riskLevel: 'write',
		description: 'Update render settings for multiple screens.',
	},
	'prompts.screen.rendering.get': {
		riskLevel: 'read',
		description: 'Get render settings for a screen.',
	},
	'prompts.screen.rendering.update': {
		riskLevel: 'write',
		description: 'Update render settings for a screen.',
	},
	'prompts.update': {
		riskLevel: 'write',
		description: 'Update prompt settings.',
	},
	'rateLimitPolicies.create': {
		riskLevel: 'write',
		description:
			'Create a rate limit policy. Early access. Requires the feature to be enabled on the tenant.',
	},
	'rateLimitPolicies.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a rate limit policy. Early access. Requires the feature to be enabled on the tenant.',
	},
	'rateLimitPolicies.get': {
		riskLevel: 'read',
		description:
			'Get a rate limit policy. Early access. Requires the feature to be enabled on the tenant.',
	},
	'rateLimitPolicies.list': {
		riskLevel: 'read',
		description:
			'Get rate limit policies. Early access. Requires the feature to be enabled on the tenant.',
	},
	'rateLimitPolicies.update': {
		riskLevel: 'write',
		description:
			'Update a rate limit policy. Early access. Requires the feature to be enabled on the tenant.',
	},
	'refreshTokens.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a refresh token.',
	},
	'refreshTokens.get': {
		riskLevel: 'read',
		description: 'Get a refresh token (GET /refresh-tokens/{id}).',
	},
	'refreshTokens.list': {
		riskLevel: 'read',
		description:
			'Get refresh tokens (GET /refresh-tokens). Early access. Requires the feature to be enabled on the tenant.',
	},
	'refreshTokens.revoke': {
		riskLevel: 'destructive',
		description:
			'Revoke refresh tokens. Early access. Requires the feature to be enabled on the tenant.',
	},
	'refreshTokens.update': {
		riskLevel: 'write',
		description: 'Update a refresh token.',
	},
	'resourceServers.create': {
		riskLevel: 'write',
		description: 'Create a resource server.',
	},
	'resourceServers.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a resource server.',
	},
	'resourceServers.get': {
		riskLevel: 'read',
		description: 'Get a resource server.',
	},
	'resourceServers.list': {
		riskLevel: 'read',
		description: 'Get resource servers.',
	},
	'resourceServers.search': {
		riskLevel: 'read',
		description:
			'Search resource servers. Early access. Requires the feature to be enabled on the tenant.',
	},
	'resourceServers.update': {
		riskLevel: 'write',
		description: 'Update a resource server.',
	},
	'riskAssessments.settings.get': {
		riskLevel: 'read',
		description: 'Get risk assessment settings.',
	},
	'riskAssessments.settings.newDevice.get': {
		riskLevel: 'read',
		description: 'Get new device assessor.',
	},
	'riskAssessments.settings.newDevice.update': {
		riskLevel: 'write',
		description: 'Update new device assessor.',
	},
	'riskAssessments.settings.update': {
		riskLevel: 'write',
		description: 'Update risk assessment settings.',
	},
	'roles.create': {
		riskLevel: 'write',
		description: 'Create a role (POST /roles).',
	},
	'roles.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a role (DELETE /roles/{id}).',
	},
	'roles.get': {
		riskLevel: 'read',
		description: 'Get a role (GET /roles/{id}).',
	},
	'roles.groups.create': {
		riskLevel: 'write',
		description: 'Assign groups to a role.',
	},
	'roles.groups.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove groups from a role.',
	},
	'roles.groups.list': {
		riskLevel: 'read',
		description: "Get a role's groups (GET /roles/{id}/groups).",
	},
	'roles.list': {
		riskLevel: 'read',
		description: 'Get roles (GET /roles).',
	},
	'roles.permissions.create': {
		riskLevel: 'write',
		description: 'Associate permissions with a role.',
	},
	'roles.permissions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove permissions from a role.',
	},
	'roles.permissions.list': {
		riskLevel: 'read',
		description: 'Get permissions granted by role.',
	},
	'roles.update': {
		riskLevel: 'write',
		description: 'Update a role (PATCH /roles/{id}).',
	},
	'roles.users.create': {
		riskLevel: 'write',
		description: 'Assign users to a role.',
	},
	'roles.users.list': {
		riskLevel: 'read',
		description: "Get a role's users (GET /roles/{id}/users).",
	},
	'selfServiceProfiles.create': {
		riskLevel: 'write',
		description: 'Create a self-service profile.',
	},
	'selfServiceProfiles.customText.get': {
		riskLevel: 'read',
		description: 'Get custom text for a self-service profile.',
	},
	'selfServiceProfiles.customText.replace': {
		riskLevel: 'write',
		description: 'Set custom text for a self-service profile.',
	},
	'selfServiceProfiles.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a self-service profile by Id.',
	},
	'selfServiceProfiles.get': {
		riskLevel: 'read',
		description: 'Get a self-service profile by Id.',
	},
	'selfServiceProfiles.list': {
		riskLevel: 'read',
		description: 'Get self-service profiles.',
	},
	'selfServiceProfiles.ssoTicket.create': {
		riskLevel: 'write',
		description:
			'Create an access ticket to initiate the Self-Service Enterprise Configuration flow.',
	},
	'selfServiceProfiles.ssoTicket.revoke': {
		riskLevel: 'destructive',
		description:
			'Revoke a Self-Service Enterprise Configuration access ticket.',
	},
	'selfServiceProfiles.update': {
		riskLevel: 'write',
		description: 'Update a self-service profile.',
	},
	'sessions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete session (DELETE /sessions/{id}).',
	},
	'sessions.get': {
		riskLevel: 'read',
		description: 'Get session (GET /sessions/{id}).',
	},
	'sessions.revoke': {
		riskLevel: 'destructive',
		description: 'Revokes a session (POST /sessions/{id}/revoke).',
	},
	'sessions.update': {
		riskLevel: 'write',
		description: 'Update session (PATCH /sessions/{id}).',
	},
	'stats.activeUsers.get': {
		riskLevel: 'read',
		description: 'Get active users count.',
	},
	'stats.daily.get': {
		riskLevel: 'read',
		description: 'Get daily stats (GET /stats/daily).',
	},
	'supplementalSignals.list': {
		riskLevel: 'read',
		description:
			'Get the supplemental signals configuration for a tenant. Early access. Requires the feature to be enabled on the tenant.',
	},
	'supplementalSignals.update': {
		riskLevel: 'write',
		description:
			'Update the supplemental signals configuration for a tenant. Early access. Requires the feature to be enabled on the tenant.',
	},
	'tenants.getSettings': {
		riskLevel: 'read',
		description: 'Get tenant settings (GET /tenants/settings).',
	},
	'tenants.updateSettings': {
		riskLevel: 'write',
		description: 'Update tenant settings.',
	},
	'tickets.emailVerification.create': {
		riskLevel: 'write',
		description: 'Create an email verification ticket.',
	},
	'tickets.passwordChange.create': {
		riskLevel: 'write',
		description: 'Create a password change ticket.',
	},
	'tokenExchangeProfiles.create': {
		riskLevel: 'write',
		description: 'Create a token exchange profile.',
	},
	'tokenExchangeProfiles.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a token exchange profile.',
	},
	'tokenExchangeProfiles.get': {
		riskLevel: 'read',
		description: 'Get a token exchange profile.',
	},
	'tokenExchangeProfiles.list': {
		riskLevel: 'read',
		description: 'Get token exchange profiles.',
	},
	'tokenExchangeProfiles.update': {
		riskLevel: 'write',
		description: 'Update an existing token exchange profile.',
	},
	'userAttributeProfiles.create': {
		riskLevel: 'write',
		description:
			'Post User Attribute Profile. Early access. Requires the feature to be enabled on the tenant.',
	},
	'userAttributeProfiles.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete User Attribute Profile. Early access. Requires the feature to be enabled on the tenant.',
	},
	'userAttributeProfiles.get': {
		riskLevel: 'read',
		description:
			'Get User Attribute Profile. Early access. Requires the feature to be enabled on the tenant.',
	},
	'userAttributeProfiles.list': {
		riskLevel: 'read',
		description:
			'Get User Attribute Profiles. Early access. Requires the feature to be enabled on the tenant.',
	},
	'userAttributeProfiles.templates.getUserAttributeProfileTemplate': {
		riskLevel: 'read',
		description:
			'Get User Attribute Profile Template. Early access. Requires the feature to be enabled on the tenant.',
	},
	'userAttributeProfiles.templates.getUserAttributeProfileTemplates': {
		riskLevel: 'read',
		description:
			'Get User Attribute Profile Templates. Early access. Requires the feature to be enabled on the tenant.',
	},
	'userAttributeProfiles.update': {
		riskLevel: 'write',
		description:
			'Modify a user attribute profile. Early access. Requires the feature to be enabled on the tenant.',
	},
	'userBlocks.deleteUserBlocks': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Unblock by identifier.',
	},
	'userBlocks.deleteUserBlocksById': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Unblock a user (DELETE /user-blocks/{id}).',
	},
	'userBlocks.get': {
		riskLevel: 'read',
		description: "Get a user's blocks (GET /user-blocks/{id}).",
	},
	'userBlocks.list': {
		riskLevel: 'read',
		description: 'Get blocks by identifier.',
	},
	'users.authenticationMethods.create': {
		riskLevel: 'write',
		description: 'Creates an authentication method for a given user.',
	},
	'users.authenticationMethods.deleteAuthenticationMethods': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete all authentication methods for the given user.',
	},
	'users.authenticationMethods.deleteAuthenticationMethodsByAuthenticationMethodId':
		{
			riskLevel: 'destructive',
			irreversible: true,
			description: 'Delete an authentication method by ID.',
		},
	'users.authenticationMethods.get': {
		riskLevel: 'read',
		description: 'Get an authentication method by ID.',
	},
	'users.authenticationMethods.list': {
		riskLevel: 'read',
		description: 'Get a list of authentication methods.',
	},
	'users.authenticationMethods.replace': {
		riskLevel: 'write',
		description:
			'Update all authentication methods by replacing them with the given ones.',
	},
	'users.authenticationMethods.update': {
		riskLevel: 'write',
		description: 'Update an authentication method.',
	},
	'users.authenticators.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete All Authenticators.',
	},
	'users.connectedAccounts.list': {
		riskLevel: 'read',
		description: "Get a User's Connected Accounts.",
	},
	'users.consentSigningKeys.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a consent signing key by key ID. Early access. Requires the feature to be enabled on the tenant.',
	},
	'users.consentSigningKeys.getUserConsentSigningKeyByKid': {
		riskLevel: 'read',
		description:
			'Get a consent signing key by key ID. Early access. Requires the feature to be enabled on the tenant.',
	},
	'users.consentSigningKeys.getUserConsentSigningKeys': {
		riskLevel: 'read',
		description:
			'Get consent signing keys for a user. Early access. Requires the feature to be enabled on the tenant.',
	},
	'users.create': {
		riskLevel: 'write',
		description: 'Create a User (POST /users).',
	},
	'users.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a User (DELETE /users/{id}).',
	},
	'users.effectivePermissions.list': {
		riskLevel: 'read',
		description:
			'List the permissions assigned to a user directly or through roles or groups.',
	},
	'users.effectivePermissions.sources.effectiveRoles.list': {
		riskLevel: 'read',
		description:
			'List the roles which grant the user a given permission (whether directly or through groups).',
	},
	'users.effectiveRoles.list': {
		riskLevel: 'read',
		description:
			'List the roles for a user with sources: directly assigned or through group membership.',
	},
	'users.effectiveRoles.sources.groups.list': {
		riskLevel: 'read',
		description: "Get a user's role source groups.",
	},
	'users.enrollments.get': {
		riskLevel: 'read',
		description:
			'Get the First Confirmed Multi-factor Authentication (MFA) Enrollment.',
	},
	'users.findByEmail': {
		riskLevel: 'read',
		description: 'Search Users by Email.',
	},
	'users.get': {
		riskLevel: 'read',
		description: 'Get a User (GET /users/{id}).',
	},
	'users.groups.list': {
		riskLevel: 'read',
		description: "Get user's groups (GET /users/{id}/groups).",
	},
	'users.identities.create': {
		riskLevel: 'write',
		description: 'Link a User Account (POST /users/{id}/identities).',
	},
	'users.identities.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Unlink a User Identity.',
	},
	'users.list': {
		riskLevel: 'read',
		description: 'List or Search Users.',
	},
	'users.logs.list': {
		riskLevel: 'read',
		description: "Get user's log events.",
	},
	'users.multifactor.actions.invalidateRememberBrowser': {
		riskLevel: 'destructive',
		description:
			'Invalidate All Remembered Browsers for Multi-factor Authentication (MFA).',
	},
	'users.multifactor.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: "Delete a User's Multi-factor Provider.",
	},
	'users.organizations.list': {
		riskLevel: 'read',
		description: "List user's organizations.",
	},
	'users.permissions.create': {
		riskLevel: 'write',
		description: 'Assign Permissions to a User.',
	},
	'users.permissions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove Permissions from a User.',
	},
	'users.permissions.list': {
		riskLevel: 'read',
		description: "Get a User's Permissions.",
	},
	'users.recoveryCodeRegeneration.create': {
		riskLevel: 'destructive',
		description:
			'Generate New Multi-factor Authentication (MFA) Recovery Code.',
	},
	'users.refreshTokens.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete refresh tokens for a user.',
	},
	'users.refreshTokens.list': {
		riskLevel: 'read',
		description: 'Get refresh tokens for a user.',
	},
	'users.revokeAccess': {
		riskLevel: 'destructive',
		description: 'Revokes selected resources from a user.',
	},
	'users.riskAssessments.clear': {
		riskLevel: 'write',
		description: 'Clear risk assessment assessors for a specific user.',
	},
	'users.roles.create': {
		riskLevel: 'write',
		description: 'Assign roles to a user.',
	},
	'users.roles.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove roles from a user.',
	},
	'users.roles.list': {
		riskLevel: 'read',
		description: "Get a user's roles (GET /users/{id}/roles).",
	},
	'users.sessions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete sessions for user.',
	},
	'users.sessions.list': {
		riskLevel: 'read',
		description: 'Get sessions for user.',
	},
	'users.update': {
		riskLevel: 'write',
		description: 'Update a User (PATCH /users/{id}).',
	},
	'verifiableCredentials.verification.templates.create': {
		riskLevel: 'write',
		description: 'Create a verifiable credential template.',
	},
	'verifiableCredentials.verification.templates.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a verifiable credential template by ID.',
	},
	'verifiableCredentials.verification.templates.get': {
		riskLevel: 'read',
		description: 'Get a verifiable credential template by ID.',
	},
	'verifiableCredentials.verification.templates.list': {
		riskLevel: 'read',
		description: 'List verifiable credential templates for a tenant.',
	},
	'verifiableCredentials.verification.templates.update': {
		riskLevel: 'write',
		description: 'Update a verifiable credential template by ID.',
	},
	'workloadIdentityIssuers.create': {
		riskLevel: 'write',
		description:
			'Create a workload identity issuer. Early access. Requires the feature to be enabled on the tenant.',
	},
	'workloadIdentityIssuers.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a workload identity issuer. Early access. Requires the feature to be enabled on the tenant.',
	},
	'workloadIdentityIssuers.get': {
		riskLevel: 'read',
		description:
			'Get a workload identity issuer. Early access. Requires the feature to be enabled on the tenant.',
	},
	'workloadIdentityIssuers.list': {
		riskLevel: 'read',
		description:
			'List workload identity issuers. Early access. Requires the feature to be enabled on the tenant.',
	},
	'workloadIdentityIssuers.update': {
		riskLevel: 'write',
		description:
			'Update a workload identity issuer. Early access. Requires the feature to be enabled on the tenant.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof auth0EndpointsNested>;
