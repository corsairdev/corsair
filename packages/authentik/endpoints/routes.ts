import type { Route } from '../transport';

// https://api.goauthentik.io/
export const routes = {
	'account.get': {
		method: 'GET',
		path: '/api/v3/core/users/me/',
		riskLevel: 'read',
		description:
			'Shows the user the token belongs to, with groups, roles and rights. is_superuser says whether it may do everything.',
	},
	'server.getVersion': {
		method: 'GET',
		path: '/api/v3/admin/version/',
		riskLevel: 'read',
		description:
			'Shows the version of authentik, the newest one it knows of, and whether it or an outpost is out of date.',
	},
	'server.getLicense': {
		method: 'GET',
		path: '/api/v3/enterprise/license/summary/',
		riskLevel: 'read',
		description:
			'Shows the state of the enterprise license, until when it is valid and how many internal and external users it covers. unlicensed is normal for the open source version.',
	},
	'users.list': {
		method: 'GET',
		path: '/api/v3/core/users/',
		riskLevel: 'read',
		description:
			'Lists or searches users. A token without all rights only sees the users it may see.',
	},
	'users.create': {
		method: 'POST',
		path: '/api/v3/core/users/',
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		description:
			'Adds a user, without a password and without an email to them. In the groups given, they get what these groups may do. They can sign in once a password is set or a source knows them. In a group with full rights, or below one, they may do everything. With the email address of somebody else they may be taken for that person in applications that know people by it. Where authentik syncs to Google Workspace, Entra or a SCIM app, they get an account there too.',
	},
	'users.get': {
		method: 'GET',
		path: '/api/v3/core/users/{userId}/',
		riskLevel: 'read',
		description:
			'Shows a user with groups, roles and attributes. Values under a name such as password or api_key come back as [hidden].',
	},
	'users.update': {
		method: 'PATCH',
		path: '/api/v3/core/users/{userId}/',
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		description:
			'Changes a user. What is left out stays. A new username or email address can break the sign-in to applications that know the user by it. Links for a new password go to the new address from then on, and with the address of somebody else the user may be taken for that person in applications.',
	},
	'users.disable': {
		method: 'PATCH',
		path: '/api/v3/core/users/{userId}/',
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		description:
			'Locks a user out: the account can no longer sign in, its sessions end and its tokens stop working. users.enable undoes the lock. The last person with full rights is refused. Such changes sent here run one after the other, but another program that does the same at that moment can still leave nobody. The user the token belongs to is refused.',
	},
	'users.enable': {
		method: 'PATCH',
		path: '/api/v3/core/users/{userId}/',
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		description:
			'Lets a disabled user sign in again, with all groups and roles they had.',
	},
	'users.delete': {
		method: 'DELETE',
		path: '/api/v3/core/users/{userId}/',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a user for good, with sessions, consents, devices, tokens, memberships and the invitations they made. users.disable keeps them. Where authentik syncs to Google Workspace, Entra or a SCIM app, the account there is deleted too, unless the provider is set otherwise: this needs deleteSyncedAccounts. Access rules for the user go too: with match all, one less lets more people in, and the last rule of an application is refused. So is the last person with full rights. Such changes sent here run one after the other, but another program that does the same at that moment can still leave nobody. The user the token belongs to is refused.',
	},
	'users.setPassword': {
		method: 'POST',
		path: '/api/v3/core/users/{userId}/set_password/',
		body: 'json',
		whole: true,
		empty: true,
		riskLevel: 'destructive',
		description:
			'Sets a new password for a user, who is not told. The old one stops working. Password policies are not checked. A directory such as Active Directory gets the new password too, if its source writes them back. users.sendRecoveryEmail lets people choose their own. The user the token belongs to is refused.',
	},
	'users.sendRecoveryEmail': {
		method: 'POST',
		path: '/api/v3/core/users/{userId}/recovery_email/',
		body: 'json',
		whole: true,
		empty: true,
		riskLevel: 'destructive',
		description:
			'Emails a user a link to choose a new password. The brand needs a recovery flow, and authentik has to be able to send email. authentik sends it after the answer: tasks.list shows whether it went out.',
	},
	'users.listPaths': {
		method: 'GET',
		path: '/api/v3/core/users/paths/',
		riskLevel: 'read',
		description: 'Lists the folders users are in.',
	},
	'users.createServiceAccount': {
		method: 'POST',
		path: '/api/v3/core/users/service_account/',
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		description:
			'Adds a user for a program, with an app password. The password does not come back here: copy it at passwordPage, where it stands under the name of the account.',
	},
	'users.listDevices': {
		method: 'GET',
		path: '/api/v3/authenticators/admin/all/',
		riskLevel: 'read',
		description:
			'Lists the second factors of a user: authenticator apps, security keys and passkeys, recovery codes, phones.',
	},
	'users.deleteDevice': {
		method: 'DELETE',
		path: '/api/v3/authenticators/admin/{kind}/{deviceId}/',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes a second factor from a user for good, for example after a lost phone. Without another one they may sign in with only a password, or be asked to set up a new one.',
	},
	'sessions.list': {
		method: 'GET',
		path: '/api/v3/core/authenticated_sessions/',
		riskLevel: 'read',
		description:
			'Lists who is signed in to authentik in a browser, with address, place and device.',
	},
	'sessions.end': {
		method: 'DELETE',
		path: '/api/v3/core/authenticated_sessions/{sessionId}/',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Signs a user out of one browser. Access tokens applications got in this session end too.',
	},
	'sessions.endAll': {
		method: 'DELETE',
		path: '/api/v3/core/authenticated_sessions/bulk_delete/',
		riskLevel: 'destructive',
		description:
			'Signs a user out of authentik in every browser. They can sign in again: users.disable stops that. Applications with a login of their own may keep it.',
	},
	'consents.list': {
		method: 'GET',
		path: '/api/v3/core/user_consent/',
		riskLevel: 'read',
		description:
			'Lists which users agreed to share their data with which applications.',
	},
	'consents.revoke': {
		method: 'DELETE',
		path: '/api/v3/core/user_consent/{consentId}/',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Takes back a consent, so the user is asked again next time. Grants the application already has stay: see grants.revoke.',
	},
	'grants.list': {
		method: 'GET',
		path: '/api/v3/oauth2/{kind}_tokens/',
		riskLevel: 'read',
		description:
			'Lists the OAuth access or refresh tokens applications hold for users, without the tokens themselves.',
	},
	'grants.revoke': {
		method: 'DELETE',
		path: '/api/v3/oauth2/{kind}_tokens/{grantId}/',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes an access or refresh token, so the application can no longer use it for this user. An application that checks tokens itself may accept an access token until it runs out.',
	},
	'groups.list': {
		method: 'GET',
		path: '/api/v3/core/groups/',
		riskLevel: 'read',
		description: 'Lists or searches groups, with the number of direct members.',
	},
	'groups.create': {
		method: 'POST',
		path: '/api/v3/core/groups/',
		body: 'json',
		whole: true,
		riskLevel: 'write',
		description:
			'Adds an empty group without rights of its own. Where authentik syncs to Google Workspace, Entra or a SCIM app, the group is made there too.',
	},
	'groups.get': {
		method: 'GET',
		path: '/api/v3/core/groups/{groupId}/',
		riskLevel: 'read',
		description:
			'Shows a group with its roles, the groups above and below it, and its first 100 direct members. users.list with groupId shows all.',
	},
	'groups.update': {
		method: 'PATCH',
		path: '/api/v3/core/groups/{groupId}/',
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		description:
			'Changes a group. What is left out stays. Members get the roles, access and full rights of all groups above. Applications that sort people by the name of a group follow a new name. Parents and roles of a group the user of the token is in are refused, and so is taking full rights from the last person who has them. Such changes sent here run one after the other, but another program that does the same at that moment can still leave nobody. SCIM apps delete the accounts of people who lose access, at the next full sync: taking the group out of one that opens an application with such a provider needs deleteSyncedAccounts. New parents do not ask, and an access rule with negate can shut the members out there.',
	},
	'groups.delete': {
		method: 'DELETE',
		path: '/api/v3/core/groups/{groupId}/',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a group for good. Its members stay, but lose what it gave them. Where authentik syncs to Google Workspace, Entra or a SCIM app, the group there is deleted too, unless the provider is set otherwise, and SCIM apps delete the accounts of people who lose access, at the next full sync: both need deleteSyncedAccounts. Access rules for the group go too: with match all, one less lets more people in, and the last rule of an application is refused. So are a group the user of the token is in, one with full rights, and one that gives them to the last person. Notification rules for it then tell nobody. Such changes sent here run one after the other, but another program that does the same at that moment can still leave nobody.',
	},
	'groups.addMember': {
		method: 'POST',
		path: '/api/v3/core/groups/{groupId}/add_user/',
		body: 'json',
		whole: true,
		empty: true,
		riskLevel: 'destructive',
		description:
			'Puts a user in a group, with all its roles and access. In a group with is_superuser, or below one, they may do everything. An access rule with negate shuts out who comes into its group. Where the application has a SCIM provider, their account there is deleted at the next full sync, and this does not ask first.',
	},
	'groups.removeMember': {
		method: 'POST',
		path: '/api/v3/core/groups/{groupId}/remove_user/',
		body: 'json',
		whole: true,
		empty: true,
		riskLevel: 'destructive',
		description:
			'Takes a user out of a group, so they lose what it gave them. Where that was the access to an application with a SCIM provider, their account there is deleted at the next full sync, and this does not ask first. The last person with full rights is refused. Such changes sent here run one after the other, but another program that does the same at that moment can still leave nobody. The user the token belongs to is refused.',
	},
	'roles.list': {
		method: 'GET',
		path: '/api/v3/rbac/roles/',
		riskLevel: 'read',
		description:
			'Lists roles. A role is a set of rights inside authentik, for users and groups.',
	},
	'roles.create': {
		method: 'POST',
		path: '/api/v3/rbac/roles/',
		body: 'json',
		whole: true,
		riskLevel: 'write',
		description: 'Adds a role without rights.',
	},
	'roles.get': {
		method: 'GET',
		path: '/api/v3/rbac/roles/{roleId}/',
		riskLevel: 'read',
		description: 'Shows a role. roles.listPermissions shows what it may do.',
	},
	'roles.rename': {
		method: 'PATCH',
		path: '/api/v3/rbac/roles/{roleId}/',
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		description: 'Gives a role another name.',
	},
	'roles.delete': {
		method: 'DELETE',
		path: '/api/v3/rbac/roles/{roleId}/',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a role for good. Everybody who has it loses its rights. A role the user of the token has is refused.',
	},
	'roles.addMember': {
		method: 'POST',
		path: '/api/v3/rbac/roles/{roleId}/add_user/',
		body: 'json',
		whole: true,
		empty: true,
		riskLevel: 'destructive',
		description:
			'Gives a role with all its rights to a user. Some rights amount to full control: see roles.addPermission. groups.update gives a role to a group.',
	},
	'roles.removeMember': {
		method: 'POST',
		path: '/api/v3/rbac/roles/{roleId}/remove_user/',
		body: 'json',
		whole: true,
		empty: true,
		riskLevel: 'destructive',
		description:
			'Takes a role from a user. What comes from a group stays. The user the token belongs to is refused.',
	},
	'roles.listPermissions': {
		method: 'GET',
		path: '/api/v3/rbac/permissions/',
		riskLevel: 'read',
		description:
			'Lists what a role may do everywhere, or with onSingleObjects what it may do with single records.',
	},
	'permissions.list': {
		method: 'GET',
		path: '/api/v3/rbac/permissions/',
		riskLevel: 'read',
		description: 'Lists or searches the rights authentik knows.',
	},
	'roles.addPermission': {
		method: 'POST',
		path: '/api/v3/rbac/permissions/assigned_by_roles/{roleId}/assign/',
		body: 'json',
		whole: true,
		empty: true,
		riskLevel: 'destructive',
		description:
			'Gives a right to everybody with a role, everywhere or only for one record. Some amount to full control of authentik: setting passwords, reading the keys of tokens, acting as another user, changing policies, mappings, flows or sources, and giving a group full rights.',
	},
	'roles.removePermission': {
		method: 'PATCH',
		path: '/api/v3/rbac/permissions/assigned_by_roles/{roleId}/unassign/',
		body: 'json',
		whole: true,
		empty: true,
		riskLevel: 'destructive',
		description:
			'Takes a right from a role. A role the user of the token has is refused.',
	},
	'applications.list': {
		method: 'GET',
		path: '/api/v3/core/applications/',
		riskLevel: 'read',
		description:
			'Lists all applications the token may see. applications.listForUser shows what one person may open.',
	},
	'applications.create': {
		method: 'POST',
		path: '/api/v3/core/applications/',
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		description:
			'Adds an application. Sign-ins go to the addresses of its provider: show them with providers.get first. Unless authentik is set otherwise, everybody can open it from now on, until applications.addAccess names who may. To avoid that, leave providerId out, add the rules, and give the provider with applications.update.',
	},
	'applications.get': {
		method: 'GET',
		path: '/api/v3/core/applications/{application}/',
		riskLevel: 'read',
		description:
			'Shows an application. applications.listAccess shows who may open it. syncProviders are the systems its users are synced to.',
	},
	'applications.update': {
		method: 'PATCH',
		path: '/api/v3/core/applications/{application}/',
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		description:
			'Changes an application. What is left out stays. Sign-ins go to the addresses of its provider: show them with providers.get first. A new slug changes the addresses the application signs in with, so its own settings have to follow. Going from match any to all can take access from people. SCIM apps delete the accounts of people who lose access, at the next full sync: then the change needs deleteSyncedAccounts.',
	},
	'applications.delete': {
		method: 'DELETE',
		path: '/api/v3/core/applications/{application}/',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes an application with its access rules and consents for good. Nobody can sign in to it any more. The provider for the sign-in stays, but its syncProviders are deleted too, such as one for SCIM or LDAP, with their settings. The accounts these made elsewhere stay there.',
	},
	'applications.checkAccess': {
		method: 'GET',
		path: '/api/v3/core/applications/{application}/check_access/',
		riskLevel: 'read',
		description:
			'Says whether a user may open an application, by working through its access rules now. A policy with Python runs its code, as in every sign-in. Asking for another user needs a token with full rights. messages and log come without the values users.get hides, and are left out when the token may not read the user.',
	},
	'applications.listForUser': {
		method: 'GET',
		path: '/api/v3/core/applications/@accessible/',
		riskLevel: 'read',
		description:
			'Lists the applications a user may open, without hidden ones. Policies with Python run their code, as in every sign-in. Asking for another user needs a token with full rights.',
	},
	'applications.listAccess': {
		method: 'GET',
		path: '/api/v3/policies/bindings/',
		riskLevel: 'read',
		description:
			'Lists the rules for who may open an application: groups, users and policies. Without any active rule it is open to everybody, unless authentik is set otherwise. One with expiring goes away by itself. A token without full rights only gets the rules it may see.',
	},
	'applications.addAccess': {
		method: 'POST',
		path: '/api/v3/policies/bindings/',
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		description:
			'Adds a rule for who may open an application: one group, user or policy. The first rule closes it for everybody else. With match any, each further rule lets more people in, with match all fewer. SCIM apps delete the accounts of people who lose access, at the next full sync: on an application with such a provider, the first rule and any rule with match all needs deleteSyncedAccounts.',
	},
	'applications.updateAccess': {
		method: 'PATCH',
		path: '/api/v3/policies/bindings/{accessId}/',
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		description:
			'Changes an access rule. What is left out stays. With match all, one rule less lets more people in. SCIM apps delete the accounts of people who lose access, at the next full sync: on an application with such a provider, a change that can take access needs deleteSyncedAccounts. The change that leaves an application without an active rule that stays opens it to everybody and is refused, unless allowEverybody is true.',
	},
	'applications.removeAccess': {
		method: 'DELETE',
		path: '/api/v3/policies/bindings/{accessId}/',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Removes an access rule, so whom it let in may lose access. With match all, one rule less lets more people in. SCIM apps delete the accounts of people who lose access, at the next full sync: on an application with such a provider, removing a rule with match any, or the last one, needs deleteSyncedAccounts. The change that leaves an application without an active rule that stays opens it to everybody and is refused, unless allowEverybody is true.',
	},
	'providers.list': {
		method: 'GET',
		path: '/api/v3/providers/all/',
		riskLevel: 'read',
		description:
			'Lists providers. A provider is the part that signs people in to an application, or that sends users to one.',
	},
	'providers.get': {
		method: 'GET',
		path: '/api/v3/providers/all/{providerId}/',
		riskLevel: 'read',
		description:
			'Shows a provider with its settings. Secrets are left out: an administrator can read them in authentik.',
	},
	'providers.delete': {
		method: 'DELETE',
		path: '/api/v3/providers/all/{providerId}/',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a provider for good, with its client id, secret and grants. Nobody can sign in to its application until it has a new one.',
	},
	'providers.createOAuth2': {
		method: 'POST',
		path: '/api/v3/providers/oauth2/',
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		description:
			'Adds an OpenID Connect and OAuth 2 provider for an application that is not there yet. Whoever owns the redirect addresses gets the sign-ins. Give its id to applications.create, then read the addresses with providers.getSetupUrls. The client secret does not come back here: copy it in authentik.',
	},
	'providers.updateOAuth2': {
		method: 'PATCH',
		path: '/api/v3/providers/oauth2/{providerId}/',
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		description:
			'Changes an OpenID Connect provider at once for everybody who signs in with it. What is left out stays.',
	},
	'providers.createSaml': {
		method: 'POST',
		path: '/api/v3/providers/saml/',
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		description:
			'Adds a SAML provider for an application that is not there yet. Whoever owns the ACS address gets the sign-ins. Give its id to applications.create, then read its addresses with providers.get and its metadata with providers.getSamlMetadata.',
	},
	'providers.updateSaml': {
		method: 'PATCH',
		path: '/api/v3/providers/saml/{providerId}/',
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		description:
			'Changes a SAML provider at once for everybody who signs in with it. What is left out stays.',
	},
	'providers.createProxy': {
		method: 'POST',
		path: '/api/v3/providers/proxy/',
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		description:
			'Adds a proxy provider, which puts a sign-in in front of an application that has none. It works once it has an application (applications.create) and an outpost (outposts.addProvider)',
	},
	'providers.updateProxy': {
		method: 'PATCH',
		path: '/api/v3/providers/proxy/{providerId}/',
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		description:
			'Changes a proxy provider at once for everybody who uses it. What is left out stays. openPaths takes the sign-in away from the addresses it names.',
	},
	'providers.getSetupUrls': {
		method: 'GET',
		path: '/api/v3/providers/oauth2/{providerId}/setup_urls/',
		riskLevel: 'read',
		description:
			'Shows the addresses to put into the application for an OpenID Connect provider: issuer, authorize, token, user info, keys and logout. Some are only there once the provider has an application.',
	},
	'providers.previewClaims': {
		method: 'GET',
		path: '/api/v3/providers/{protocol}/{providerId}/preview_user/',
		riskLevel: 'read',
		description:
			'Shows what an application would be told about a user by an OpenID Connect or SAML provider. Nobody is signed in, but the mappings run their Python as in a sign-in. Values users.get hides are hidden here too.',
	},
	'providers.getSamlMetadata': {
		method: 'GET',
		path: '/api/v3/providers/saml/{providerId}/metadata/',
		riskLevel: 'read',
		description:
			'Gives the SAML metadata as XML to put into the application, with the public certificate. The provider needs an application first.',
	},
	'providers.getSyncStatus': {
		method: 'GET',
		path: '/api/v3/providers/{protocol}/{providerId}/sync/status/',
		riskLevel: 'read',
		description:
			'Shows whether a provider that sends users to another system is at it now, and how the last run went.',
	},
	'providers.syncObject': {
		method: 'POST',
		path: '/api/v3/providers/{protocol}/{providerId}/sync/object/',
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		description:
			'Sends one user or group to the other system now, where it is added or changed.',
	},
	'events.list': {
		method: 'GET',
		path: '/api/v3/events/events/',
		riskLevel: 'read',
		description:
			'Lists what happened in authentik, newest first: sign-ins, failed ones, changes, mails and errors. Failed sign-ins have action login_failed.',
	},
	'events.get': {
		method: 'GET',
		path: '/api/v3/events/events/{eventId}/',
		riskLevel: 'read',
		description:
			'Shows an event with its details. The text of mails, ids of invitations and values that look like secrets are left out.',
	},
	'events.getVolume': {
		method: 'GET',
		path: '/api/v3/events/events/volume/',
		riskLevel: 'read',
		description: 'Counts events by kind over the last days, in steps.',
	},
	'events.getTopApplications': {
		method: 'GET',
		path: '/api/v3/events/events/top_per_user/',
		riskLevel: 'read',
		description:
			'Shows which applications people signed in to most, with the number of sign-ins and of different users.',
	},
	'notifications.list': {
		method: 'GET',
		path: '/api/v3/events/notifications/',
		riskLevel: 'read',
		description:
			'Lists the notifications authentik shows the user of the token, newest first. events.get with the eventId shows what happened.',
	},
	'notifications.markAllRead': {
		method: 'POST',
		path: '/api/v3/events/notifications/mark_all_seen/',
		body: 'json',
		whole: true,
		empty: true,
		riskLevel: 'write',
		description: 'Marks all notifications of the user of the token as read.',
	},
	'notificationRules.list': {
		method: 'GET',
		path: '/api/v3/events/rules/',
		riskLevel: 'read',
		description: 'Lists the rules for who is told about which events.',
	},
	'notificationRules.create': {
		method: 'POST',
		path: '/api/v3/events/rules/',
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		description:
			'Has authentik tell a group about certain events from now on, by the ways given, such as email. Makes the rule and an event matcher policy with the same name for it.',
	},
	'notificationRules.get': {
		method: 'GET',
		path: '/api/v3/events/rules/{ruleId}/',
		riskLevel: 'read',
		description: 'Shows a notification rule with the events it looks for.',
	},
	'notificationRules.update': {
		method: 'PATCH',
		path: '/api/v3/events/rules/{ruleId}/',
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		description:
			'Changes who is told and how. What is left out stays, also the events it looks for. Without a group, and with notifyActor false, nobody is told.',
	},
	'notificationRules.delete': {
		method: 'DELETE',
		path: '/api/v3/events/rules/{ruleId}/',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a notification rule for good, so nobody is told by it any more. The event matcher made with it goes too, unless something else uses it. note tells when it could not be deleted.',
	},
	'notificationTransports.list': {
		method: 'GET',
		path: '/api/v3/events/transports/',
		riskLevel: 'read',
		description:
			'Lists the ways notifications go out: inside authentik, by email, or to a webhook such as Slack. Webhook addresses are left out.',
	},
	'notificationTransports.test': {
		method: 'POST',
		path: '/api/v3/events/transports/{transportId}/test/',
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		description:
			'Sends a test notification for the user of the token. By email it goes to their address, to a webhook such as Slack everybody in the channel sees it. status is the answer of a webhook.',
	},
	'invitations.list': {
		method: 'GET',
		path: '/api/v3/stages/invitation/invitations/',
		riskLevel: 'read',
		description:
			'Lists invitations to make an account. Their links are left out: invitations.getLink gives one.',
	},
	'invitations.getLink': {
		method: 'GET',
		path: '/api/v3/stages/invitation/invitations/',
		riskLevel: 'destructive',
		description:
			'Gives the link of an invitation. Whoever has it can make an account, so show it only to the person it is for.',
	},
	'invitations.create': {
		method: 'POST',
		path: '/api/v3/stages/invitation/invitations/',
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		description:
			'Makes an invitation, with which somebody can make their own account through an enrollment flow. Nobody is told: invitations.sendEmail or invitations.getLink come next.',
	},
	'invitations.sendEmail': {
		method: 'POST',
		path: '/api/v3/stages/invitation/invitations/{name}/send_email/',
		body: 'json',
		whole: true,
		empty: true,
		riskLevel: 'destructive',
		description:
			'Emails the link of an invitation to people. One for single use works for the first of them only. authentik sends it after the answer: tasks.list shows whether it went out.',
	},
	'invitations.delete': {
		method: 'DELETE',
		path: '/api/v3/stages/invitation/invitations/{name}/',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes an invitation for good, so its link stops working. Accounts made with it stay.',
	},
	'flows.list': {
		method: 'GET',
		path: '/api/v3/flows/instances/',
		riskLevel: 'read',
		description:
			'Lists flows. A flow is the series of steps people go through to sign in, make an account, recover a password or sign out.',
	},
	'flows.get': {
		method: 'GET',
		path: '/api/v3/flows/instances/{flow}/',
		riskLevel: 'read',
		description: 'Shows a flow. flows.listStages shows its steps.',
	},
	'flows.listStages': {
		method: 'GET',
		path: '/api/v3/flows/bindings/',
		riskLevel: 'read',
		description:
			'Lists the steps of a flow in their order, with the policies that decide whether a step is shown.',
	},
	'stages.list': {
		method: 'GET',
		path: '/api/v3/stages/all/',
		riskLevel: 'read',
		description:
			'Lists the steps flows are made of, with the flows that use each.',
	},
	'policies.list': {
		method: 'GET',
		path: '/api/v3/policies/all/',
		riskLevel: 'read',
		description:
			'Lists policies. A policy decides whether somebody may go on, such as rules for passwords or a piece of Python.',
	},
	'policies.get': {
		method: 'GET',
		path: '/api/v3/policies/all/{policyId}/',
		riskLevel: 'read',
		description:
			'Shows a policy with its settings, also the Python of an expression policy. Texts given to a name such as password or api_key, Bearer values and logins in addresses come back as [hidden]. A secret in another place of the Python is shown.',
	},
	'policies.test': {
		method: 'POST',
		path: '/api/v3/policies/all/{policyId}/test/',
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		description:
			'Runs a policy for a user now and says whether it lets them pass. An expression policy runs its own code, which can also send or change something. messages and log come without the values users.get hides.',
	},
	'reputation.list': {
		method: 'GET',
		path: '/api/v3/policies/reputation/scores/',
		riskLevel: 'read',
		description:
			'Lists reputation scores. Failed sign-ins lower the score of a username and an IP address, and a reputation policy can block low ones.',
	},
	'reputation.reset': {
		method: 'DELETE',
		path: '/api/v3/policies/reputation/scores/{scoreId}/',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a score, so that username and IP address start again at zero, for example after somebody mistyped their password too often.',
	},
	'mappings.list': {
		method: 'GET',
		path: '/api/v3/propertymappings/all/',
		riskLevel: 'read',
		description:
			'Lists property mappings: small pieces of Python that say what applications are told about people, or what is taken over from a source.',
	},
	'mappings.get': {
		method: 'GET',
		path: '/api/v3/propertymappings/all/{mappingId}/',
		riskLevel: 'read',
		description:
			'Shows a property mapping with its Python. Texts given to a name such as password or api_key, Bearer values and logins in addresses come back as [hidden]. A secret in another place of the Python is shown.',
	},
	'mappings.test': {
		method: 'POST',
		path: '/api/v3/propertymappings/all/{mappingId}/test/',
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		description:
			'Runs a property mapping for a user now and shows its result or error, without the values users.get hides. It runs its own code, which can also send or change something.',
	},
	'sources.list': {
		method: 'GET',
		path: '/api/v3/sources/all/',
		riskLevel: 'read',
		description:
			'Lists where users come from: LDAP and other directories, and sign-ins with Google, GitHub, SAML and the like.',
	},
	'sources.get': {
		method: 'GET',
		path: '/api/v3/sources/all/{source}/',
		riskLevel: 'read',
		description: 'Shows a source, without its secrets.',
	},
	'sources.getSyncStatus': {
		method: 'GET',
		path: '/api/v3/sources/{protocol}/{source}/sync/status/',
		riskLevel: 'read',
		description:
			'Shows whether users are being taken over from a directory now, and how the last run went.',
	},
	'certificates.list': {
		method: 'GET',
		path: '/api/v3/crypto/certificatekeypairs/',
		riskLevel: 'read',
		description:
			'Lists certificates with the day they end. Private keys never come back.',
	},
	'certificates.get': {
		method: 'GET',
		path: '/api/v3/crypto/certificatekeypairs/{certificateId}/',
		riskLevel: 'read',
		description:
			'Shows a certificate with its public part as PEM text and what uses it, as far as the token may see that. authentik keeps an event of this look.',
	},
	'certificates.delete': {
		method: 'DELETE',
		path: '/api/v3/crypto/certificatekeypairs/{certificateId}/',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a certificate and its private key for good. One that something still uses is refused. Only a token with full rights can do this, since authentik does not tell others all that uses it.',
	},
	'certificates.generate': {
		method: 'POST',
		path: '/api/v3/crypto/certificatekeypairs/generate/',
		body: 'json',
		whole: true,
		riskLevel: 'write',
		description:
			'Makes a new self-signed certificate with a private key, which stays in authentik. Nothing uses it yet.',
	},
	'brands.list': {
		method: 'GET',
		path: '/api/v3/core/brands/',
		riskLevel: 'read',
		description:
			'Lists brands: which domain shows which title and logo, and which flows it uses for signing in, out and recovery.',
	},
	'outposts.list': {
		method: 'GET',
		path: '/api/v3/outposts/instances/',
		riskLevel: 'read',
		description:
			'Lists outposts, the parts of authentik that run next to applications for proxy, LDAP, RADIUS and remote desktops, with their providers.',
	},
	'outposts.getHealth': {
		method: 'GET',
		path: '/api/v3/outposts/instances/{outpostId}/health/',
		riskLevel: 'read',
		description:
			'Shows the running copies of an outpost: when each was last seen, its version and whether that is out of date.',
	},
	'outposts.addProvider': {
		method: 'PATCH',
		path: '/api/v3/outposts/instances/{outpostId}/',
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		description:
			'Has an outpost serve a provider, so its application is reachable through it at once. The kinds have to match.',
	},
	'outposts.removeProvider': {
		method: 'PATCH',
		path: '/api/v3/outposts/instances/{outpostId}/',
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		description:
			'Takes a provider off an outpost, so its application is no longer reachable through it.',
	},
	'blueprints.list': {
		method: 'GET',
		path: '/api/v3/managed/blueprints/',
		riskLevel: 'read',
		description:
			'Lists blueprints, the files that set up flows, groups and other parts of authentik, and whether each went through.',
	},
	'blueprints.apply': {
		method: 'POST',
		path: '/api/v3/managed/blueprints/{blueprintId}/apply/',
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		description:
			'Applies a blueprint again. Everything it describes is set back to what the file says, over changes made by hand. The one for the sign-in flow brings its standard steps back, such as the password step. authentik Bootstrap makes the user akadmin with full rights again if it was deleted. It runs after the answer: blueprints.list shows how it went.',
	},
	'tasks.list': {
		method: 'GET',
		path: '/api/v3/tasks/tasks/',
		riskLevel: 'read',
		description:
			'Lists what authentik does in the background, newest first, such as sending mail, syncing users and applying blueprints.',
	},
	'tasks.get': {
		method: 'GET',
		path: '/api/v3/tasks/tasks/{taskId}/',
		riskLevel: 'read',
		description: 'Shows a background task with its log.',
	},
	'tasks.getSummary': {
		method: 'GET',
		path: '/api/v3/tasks/tasks/status/',
		mixed: true,
		riskLevel: 'read',
		description: 'Counts background tasks by outcome.',
	},
	'tasks.retry': {
		method: 'POST',
		path: '/api/v3/tasks/tasks/{taskId}/retry/',
		body: 'json',
		whole: true,
		empty: true,
		riskLevel: 'destructive',
		description:
			'Runs a failed background task again. A mail that did go out is sent twice.',
	},
	'schedules.list': {
		method: 'GET',
		path: '/api/v3/tasks/schedules/',
		riskLevel: 'read',
		description:
			'Lists what authentik does again and again, when it runs next and how it went last.',
	},
	'schedules.run': {
		method: 'POST',
		path: '/api/v3/tasks/schedules/{scheduleId}/send/',
		body: 'json',
		whole: true,
		empty: true,
		riskLevel: 'destructive',
		description:
			'Runs a schedule now, on top of its usual times. A sync of a directory can change or remove many users.',
	},
	'tokens.list': {
		method: 'GET',
		path: '/api/v3/core/tokens/',
		riskLevel: 'read',
		description:
			'Lists API tokens, app passwords and the like, with their users and when they end. The tokens themselves never come back.',
	},
	'tokens.create': {
		method: 'POST',
		path: '/api/v3/core/tokens/',
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		description:
			'Makes an API token or app password with which a program can act as a user. It does not come back here: copy it at tokenPage, under its identifier.',
	},
	'tokens.delete': {
		method: 'DELETE',
		path: '/api/v3/core/tokens/{token}/',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a token for good. What uses it stops working at once. API tokens of the user this connection belongs to are refused, since this may be one of them, and so are the ones authentik made for itself.',
	},
} as const satisfies Record<string, Route>;
