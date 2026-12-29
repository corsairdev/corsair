# @corsair-dev/duo

Manage Duo users, phones, tokens, groups, administrators, policies and integrations. Review authentication logs and Trust Monitor events.

## Install

```bash
pnpm add @corsair-dev/duo
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `administrativeUnits.create` | `duo.api.administrativeUnits.create` | `destructive` | Create administrative unit. |
| `administrativeUnits.get` | `duo.api.administrativeUnits.get` | `read` | Get administrative unit. |
| `administrativeUnits.list` | `duo.api.administrativeUnits.list` | `read` | List administrative units. |
| `administrativeUnits.remove` | `duo.api.administrativeUnits.remove` | `destructive` | Remove administrative unit. |
| `administrativeUnits.removeAdmin` | `duo.api.administrativeUnits.removeAdmin` | `destructive` | Remove admin for administrative units. |
| `administrativeUnits.removeGroup` | `duo.api.administrativeUnits.removeGroup` | `destructive` | Remove group for administrative units. |
| `administrativeUnits.removeIntegration` | `duo.api.administrativeUnits.removeIntegration` | `destructive` | Remove integration for administrative units. |
| `administrativeUnits.update` | `duo.api.administrativeUnits.update` | `destructive` | Update administrative unit. |
| `administrativeUnits.updateAdmin` | `duo.api.administrativeUnits.updateAdmin` | `destructive` | Update admin for administrative units. |
| `administrativeUnits.updateGroup` | `duo.api.administrativeUnits.updateGroup` | `destructive` | Update group for administrative units. |
| `administrativeUnits.updateIntegration` | `duo.api.administrativeUnits.updateIntegration` | `destructive` | Update integration for administrative units. |
| `adminRoles.get` | `duo.api.adminRoles.get` | `read` | Get admin role. |
| `adminRoles.list` | `duo.api.adminRoles.list` | `read` | List admin roles. |
| `admins.clearInactivity` | `duo.api.admins.clearInactivity` | `destructive` | Clear inactivity for admins. |
| `admins.create` | `duo.api.admins.create` | `destructive` | Create admin. |
| `admins.get` | `duo.api.admins.get` | `read` | Get admin. |
| `admins.getAllowedAuthMethods` | `duo.api.admins.getAllowedAuthMethods` | `read` | Get allowed auth methods for admins. |
| `admins.getExternalPasswordStatus` | `duo.api.admins.getExternalPasswordStatus` | `read` | Check whether an administrator’s password is managed externally. |
| `admins.invite` | `duo.api.admins.invite` | `destructive` | Email an administrator invitation. Specify a role to avoid the default Owner access. |
| `admins.list` | `duo.api.admins.list` | `read` | List admins. |
| `admins.listActivations` | `duo.api.admins.listActivations` | `read` | List activations for admins. |
| `admins.listExternalPasswordStatus` | `duo.api.admins.listExternalPasswordStatus` | `read` | List the external password management status of administrators. |
| `admins.remove` | `duo.api.admins.remove` | `destructive` | Remove admin. |
| `admins.reset` | `duo.api.admins.reset` | `destructive` | Reset the administrator’s account and require reactivation. |
| `admins.revokeInvitation` | `duo.api.admins.revokeInvitation` | `destructive` | Revoke invitation for admins. |
| `admins.sendActivationEmail` | `duo.api.admins.sendActivationEmail` | `destructive` | Email a new activation link to the administrator. |
| `admins.setAllowedAuthMethods` | `duo.api.admins.setAllowedAuthMethods` | `destructive` | Set allowed auth methods for admins. |
| `admins.setExternalPassword` | `duo.api.admins.setExternalPassword` | `destructive` | Set an externally managed administrator password or change how the password is managed. |
| `admins.syncAdmin` | `duo.api.admins.syncAdmin` | `destructive` | Sync admin for admins. |
| `admins.update` | `duo.api.admins.update` | `destructive` | Update admin. |
| `agentClasses.get` | `duo.api.agentClasses.get` | `read` | Get an agent class by key. |
| `agentClasses.list` | `duo.api.agentClasses.list` | `read` | List agent classes. |
| `agentClasses.listAgentClientInstances` | `duo.api.agentClasses.listAgentClientInstances` | `read` | List agent client instances for agent classes. |
| `agentClasses.listAgentInstances` | `duo.api.agentClasses.listAgentInstances` | `read` | List agent instances for agent classes. |
| `agentClientInstances.get` | `duo.api.agentClientInstances.get` | `read` | Get agent client instance. |
| `agentClientInstances.list` | `duo.api.agentClientInstances.list` | `read` | List agent client instances. |
| `agentInstances.list` | `duo.api.agentInstances.list` | `read` | List agent instances. |
| `branding.get` | `duo.api.branding.get` | `read` | Get branding. |
| `branding.getCustomMessaging` | `duo.api.branding.getCustomMessaging` | `read` | Get custom messaging for branding. |
| `branding.getDraft` | `duo.api.branding.getDraft` | `read` | Get draft for branding. |
| `branding.publish` | `duo.api.branding.publish` | `destructive` | Publish for branding. |
| `branding.removeUsers` | `duo.api.branding.removeUsers` | `write` | Remove a tester from the branding draft. |
| `branding.saveDraft` | `duo.api.branding.saveDraft` | `write` | Save draft for branding. |
| `branding.setCustomMessaging` | `duo.api.branding.setCustomMessaging` | `destructive` | Publish help text and links on the live Universal Prompt. |
| `branding.update` | `duo.api.branding.update` | `destructive` | Update branding. |
| `branding.updateUsers` | `duo.api.branding.updateUsers` | `write` | Update users for branding. |
| `desktopAuthenticators.createSharedDeviceAuth` | `duo.api.desktopAuthenticators.createSharedDeviceAuth` | `destructive` | Create shared device auth for desktop authenticators. |
| `desktopAuthenticators.get` | `duo.api.desktopAuthenticators.get` | `read` | Get desktop authenticator. |
| `desktopAuthenticators.getSharedDeviceAuth` | `duo.api.desktopAuthenticators.getSharedDeviceAuth` | `read` | Get shared device auth for desktop authenticators. |
| `desktopAuthenticators.list` | `duo.api.desktopAuthenticators.list` | `read` | List desktop authenticators. |
| `desktopAuthenticators.listSharedDeviceAuth` | `duo.api.desktopAuthenticators.listSharedDeviceAuth` | `read` | List shared device auth for desktop authenticators. |
| `desktopAuthenticators.remove` | `duo.api.desktopAuthenticators.remove` | `destructive` | Remove desktop authenticator. |
| `desktopAuthenticators.removeSharedDeviceAuth` | `duo.api.desktopAuthenticators.removeSharedDeviceAuth` | `destructive` | Remove shared device auth for desktop authenticators. |
| `desktopAuthenticators.updateSharedDeviceAuth` | `duo.api.desktopAuthenticators.updateSharedDeviceAuth` | `destructive` | Update shared device auth for desktop authenticators. |
| `endpoints.get` | `duo.api.endpoints.get` | `read` | Get endpoint. |
| `endpoints.list` | `duo.api.endpoints.list` | `read` | List endpoints. |
| `groups.create` | `duo.api.groups.create` | `write` | Create group. |
| `groups.get` | `duo.api.groups.get` | `read` | Get group. |
| `groups.list` | `duo.api.groups.list` | `read` | List groups. |
| `groups.listUsers` | `duo.api.groups.listUsers` | `read` | List users for groups. |
| `groups.remove` | `duo.api.groups.remove` | `destructive` | Remove group. |
| `groups.update` | `duo.api.groups.update` | `destructive` | Update group. |
| `identityVerification.cancel` | `duo.api.identityVerification.cancel` | `destructive` | Cancel for identity verification. |
| `identityVerification.getStatus` | `duo.api.identityVerification.getStatus` | `read` | Get status for identity verification. |
| `info.getAuthenticationAttempts` | `duo.api.info.getAuthenticationAttempts` | `read` | Get authentication attempts for info. |
| `info.getDashboardSummary` | `duo.api.info.getDashboardSummary` | `read` | Get dashboard summary for info. |
| `info.getSummary` | `duo.api.info.getSummary` | `read` | Get summary for info. |
| `info.getTelephonyCreditsUsed` | `duo.api.info.getTelephonyCreditsUsed` | `read` | Get telephony credits used for info. |
| `info.getUserAuthenticationAttempts` | `duo.api.info.getUserAuthenticationAttempts` | `read` | Get user authentication attempts for info. |
| `integrations.create` | `duo.api.integrations.create` | `destructive` | Create an integration. Store its secret key now because later reads omit it. |
| `integrations.get` | `duo.api.integrations.get` | `read` | Get integration. |
| `integrations.list` | `duo.api.integrations.list` | `read` | List integrations. |
| `integrations.remove` | `duo.api.integrations.remove` | `destructive` | Remove integration. |
| `integrations.update` | `duo.api.integrations.update` | `destructive` | Update integration. |
| `logs.getActivity` | `duo.api.logs.getActivity` | `read` | Get activity for logs. |
| `logs.getAdministrator` | `duo.api.logs.getAdministrator` | `read` | Get administrator for logs. |
| `logs.getAuthentication` | `duo.api.logs.getAuthentication` | `read` | Get authentication for logs. |
| `logs.getAuthorization` | `duo.api.logs.getAuthorization` | `read` | Get authorization for logs. |
| `logs.getOfflineEnrollment` | `duo.api.logs.getOfflineEnrollment` | `read` | Get offline enrollment for logs. |
| `logs.getTelephony` | `duo.api.logs.getTelephony` | `read` | Get telephony for logs. |
| `nonHumanIdentities.get` | `duo.api.nonHumanIdentities.get` | `read` | Get a non-human identity by key. |
| `nonHumanIdentities.list` | `duo.api.nonHumanIdentities.list` | `read` | List non human identities. |
| `passport.getConfig` | `duo.api.passport.getConfig` | `read` | Get config for passport. |
| `passport.updateConfig` | `duo.api.passport.updateConfig` | `destructive` | Update config for passport. |
| `phones.create` | `duo.api.phones.create` | `write` | Create phone. |
| `phones.get` | `duo.api.phones.get` | `read` | Get phone. |
| `phones.list` | `duo.api.phones.list` | `read` | List phones. |
| `phones.remove` | `duo.api.phones.remove` | `destructive` | Remove phone. |
| `phones.sendSmsActivation` | `duo.api.phones.sendSmsActivation` | `destructive` | Send a Duo Mobile activation text to this phone. |
| `phones.sendSmsInstallation` | `duo.api.phones.sendSmsInstallation` | `destructive` | Send sms installation for phones. |
| `phones.setQuarantineStatus` | `duo.api.phones.setQuarantineStatus` | `destructive` | Set quarantine status for phones. |
| `phones.update` | `duo.api.phones.update` | `destructive` | Update phone. |
| `policies.calculate` | `duo.api.policies.calculate` | `read` | Calculate the effective policy for a user and integration. |
| `policies.copy` | `duo.api.policies.copy` | `destructive` | Copy for policies. |
| `policies.create` | `duo.api.policies.create` | `destructive` | Create a policy. App assignments can replace the current policy across all applications. |
| `policies.get` | `duo.api.policies.get` | `read` | Get an authentication policy by its key. |
| `policies.getGlobal` | `duo.api.policies.getGlobal` | `read` | Retrieve the global authentication policy. |
| `policies.getSummary` | `duo.api.policies.getSummary` | `read` | Get summary for policies. |
| `policies.list` | `duo.api.policies.list` | `read` | List policies. |
| `policies.remove` | `duo.api.policies.remove` | `destructive` | Delete an authentication policy. |
| `policies.update` | `duo.api.policies.update` | `destructive` | Change a live policy, remove policy sections or replace application and group assignments. |
| `policies.updateMany` | `duo.api.policies.updateMany` | `destructive` | Apply the selected changes to every listed policy or to all policies. |
| `registeredDevices.block` | `duo.api.registeredDevices.block` | `destructive` | Block for registered devices. |
| `registeredDevices.blockOne` | `duo.api.registeredDevices.blockOne` | `destructive` | Block one registered device. |
| `registeredDevices.get` | `duo.api.registeredDevices.get` | `read` | Get registered device. |
| `registeredDevices.getBlocked` | `duo.api.registeredDevices.getBlocked` | `read` | Get blocked for registered devices. |
| `registeredDevices.list` | `duo.api.registeredDevices.list` | `read` | List registered devices. |
| `registeredDevices.listBlocked` | `duo.api.registeredDevices.listBlocked` | `read` | List blocked for registered devices. |
| `registeredDevices.remove` | `duo.api.registeredDevices.remove` | `destructive` | Remove registered device. |
| `registeredDevices.unblock` | `duo.api.registeredDevices.unblock` | `destructive` | Unblock for registered devices. |
| `registeredDevices.unblockMany` | `duo.api.registeredDevices.unblockMany` | `destructive` | Unblock many for registered devices. |
| `settings.get` | `duo.api.settings.get` | `read` | Get setting. |
| `settings.update` | `duo.api.settings.update` | `destructive` | Update setting. |
| `tokens.create` | `duo.api.tokens.create` | `destructive` | Create token. |
| `tokens.get` | `duo.api.tokens.get` | `read` | Get token. |
| `tokens.list` | `duo.api.tokens.list` | `read` | List tokens. |
| `tokens.remove` | `duo.api.tokens.remove` | `destructive` | Remove token. |
| `trustMonitor.listEvents` | `duo.api.trustMonitor.listEvents` | `read` | List events for trust monitor. |
| `users.assignPhone` | `duo.api.users.assignPhone` | `destructive` | Assign phone for users. |
| `users.assignToken` | `duo.api.users.assignToken` | `destructive` | Assign token for users. |
| `users.create` | `duo.api.users.create` | `destructive` | Create user. |
| `users.enroll` | `duo.api.users.enroll` | `destructive` | Enroll a user in Duo and send the enrollment notification. |
| `users.get` | `duo.api.users.get` | `read` | Get user. |
| `users.joinGroup` | `duo.api.users.joinGroup` | `destructive` | Join group for users. |
| `users.list` | `duo.api.users.list` | `read` | List users. |
| `users.listDesktopAuthenticators` | `duo.api.users.listDesktopAuthenticators` | `read` | List desktop authenticators for users. |
| `users.listDirectorySyncs` | `duo.api.users.listDirectorySyncs` | `read` | List directory syncs for users. |
| `users.listGroups` | `duo.api.users.listGroups` | `read` | List groups for users. |
| `users.listPhones` | `duo.api.users.listPhones` | `read` | List phones for users. |
| `users.listTokens` | `duo.api.users.listTokens` | `read` | List tokens for users. |
| `users.listWebAuthnCredentials` | `duo.api.users.listWebAuthnCredentials` | `read` | List web authn credentials for users. |
| `users.remove` | `duo.api.users.remove` | `destructive` | Remove user. |
| `users.removeGroups` | `duo.api.users.removeGroups` | `destructive` | Remove groups for users. |
| `users.removePhones` | `duo.api.users.removePhones` | `destructive` | Remove phones for users. |
| `users.removeTokens` | `duo.api.users.removeTokens` | `destructive` | Remove tokens for users. |
| `users.restoreMany` | `duo.api.users.restoreMany` | `destructive` | Restore the selected users from the trash. |
| `users.syncUser` | `duo.api.users.syncUser` | `destructive` | Sync user for users. |
| `users.trashMany` | `duo.api.users.trashMany` | `destructive` | Move the listed users to the trash and prevent them from signing in. |
| `users.update` | `duo.api.users.update` | `destructive` | Update user. |
| `webauthnCredentials.get` | `duo.api.webauthnCredentials.get` | `read` | Get webauthncredential. |
| `webauthnCredentials.list` | `duo.api.webauthnCredentials.list` | `read` | List webauthncredentials. |
| `webauthnCredentials.remove` | `duo.api.webauthnCredentials.remove` | `destructive` | Remove webauthncredential. |

## Auth

Secret key from the Duo Admin API application.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/duo

## License

Apache-2.0
