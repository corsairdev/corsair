# @corsair-dev/duo

Manage Duo users, phones, tokens, groups, administrators, policies and integrations. Review authentication logs and Trust Monitor events.

## Install

```bash
pnpm add @corsair-dev/duo
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `administrativeUnits.create` | `duo.api.administrativeUnits.create` | `destructive` | Create for Duo administrativeUnits |
| `administrativeUnits.get` | `duo.api.administrativeUnits.get` | `read` | Get a single record from Duo administrative Units |
| `administrativeUnits.list` | `duo.api.administrativeUnits.list` | `read` | List Duo administrative Units |
| `administrativeUnits.remove` | `duo.api.administrativeUnits.remove` | `destructive` | Remove for Duo administrativeUnits |
| `administrativeUnits.removeAdmin` | `duo.api.administrativeUnits.removeAdmin` | `destructive` | Remove Admin for Duo administrativeUnits |
| `administrativeUnits.removeGroup` | `duo.api.administrativeUnits.removeGroup` | `destructive` | Remove Group for Duo administrativeUnits |
| `administrativeUnits.removeIntegration` | `duo.api.administrativeUnits.removeIntegration` | `destructive` | Remove Integration for Duo administrativeUnits |
| `administrativeUnits.update` | `duo.api.administrativeUnits.update` | `destructive` | Update for Duo administrativeUnits |
| `administrativeUnits.updateAdmin` | `duo.api.administrativeUnits.updateAdmin` | `destructive` | Update Admin for Duo administrativeUnits |
| `administrativeUnits.updateGroup` | `duo.api.administrativeUnits.updateGroup` | `destructive` | Update Group for Duo administrativeUnits |
| `administrativeUnits.updateIntegration` | `duo.api.administrativeUnits.updateIntegration` | `destructive` | Update Integration for Duo administrativeUnits |
| `adminRoles.get` | `duo.api.adminRoles.get` | `read` | Get for Duo adminRoles |
| `adminRoles.list` | `duo.api.adminRoles.list` | `read` | List for Duo adminRoles |
| `admins.clearInactivity` | `duo.api.admins.clearInactivity` | `destructive` | Create Clear Inactivity for Duo admins |
| `admins.create` | `duo.api.admins.create` | `destructive` | Create for Duo admins |
| `admins.get` | `duo.api.admins.get` | `read` | Get a single record from Duo admins |
| `admins.getAllowedAuthMethods` | `duo.api.admins.getAllowedAuthMethods` | `read` | Read Duo admins allowed Auth Methods |
| `admins.getPasswordPolicy` | `duo.api.admins.getPasswordPolicy` | `read` | List Password Mgmt for Duo admins |
| `admins.getPasswordPolicyForAdmin` | `duo.api.admins.getPasswordPolicyForAdmin` | `read` | List Password Mgmt for Duo admins |
| `admins.invite` | `duo.api.admins.invite` | `destructive` | Create Activations for Duo admins |
| `admins.list` | `duo.api.admins.list` | `read` | List Duo admins |
| `admins.listActivations` | `duo.api.admins.listActivations` | `read` | List Activations for Duo admins |
| `admins.remove` | `duo.api.admins.remove` | `destructive` | Remove for Duo admins |
| `admins.reset` | `duo.api.admins.reset` | `destructive` | Create Reset for Duo admins |
| `admins.revokeInvitation` | `duo.api.admins.revokeInvitation` | `destructive` | Remove Activations for Duo admins |
| `admins.sendActivationEmail` | `duo.api.admins.sendActivationEmail` | `destructive` | Create Email for Duo admins |
| `admins.setAllowedAuthMethods` | `duo.api.admins.setAllowedAuthMethods` | `destructive` | Create Allowed Auth Methods for Duo admins |
| `admins.setPasswordPolicy` | `duo.api.admins.setPasswordPolicy` | `destructive` | Create Password Mgmt for Duo admins |
| `admins.syncAdmin` | `duo.api.admins.syncAdmin` | `destructive` | Create Syncadmin for Duo admins |
| `admins.update` | `duo.api.admins.update` | `destructive` | Update for Duo admins |
| `agentClasses.get` | `duo.api.agentClasses.get` | `read` | Get for Duo agentClasses |
| `agentClasses.list` | `duo.api.agentClasses.list` | `read` | List for Duo agentClasses |
| `agentClasses.listAgentClientInstances` | `duo.api.agentClasses.listAgentClientInstances` | `read` | List Agent Client Instances for Duo agentClasses |
| `agentClasses.listAgentInstances` | `duo.api.agentClasses.listAgentInstances` | `read` | List Agent Instances for Duo agentClasses |
| `agentClientInstances.get` | `duo.api.agentClientInstances.get` | `read` | Get for Duo agentClientInstances |
| `agentClientInstances.list` | `duo.api.agentClientInstances.list` | `read` | List for Duo agentClientInstances |
| `agentInstances.list` | `duo.api.agentInstances.list` | `read` | List for Duo agentInstances |
| `billing.getEdition` | `duo.api.billing.getEdition` | `read` | Read Duo billing edition |
| `billing.getTelephonyCredits` | `duo.api.billing.getTelephonyCredits` | `read` | Read Duo billing telephony Credits |
| `billing.getUserLimit` | `duo.api.billing.getUserLimit` | `read` | Read Duo billing user Limit |
| `branding.get` | `duo.api.branding.get` | `read` | List for Duo branding |
| `branding.getCustomMessaging` | `duo.api.branding.getCustomMessaging` | `read` | List Custom Messaging for Duo branding |
| `branding.getDraft` | `duo.api.branding.getDraft` | `read` | List Draft for Duo branding |
| `branding.publish` | `duo.api.branding.publish` | `destructive` | Create Publish for Duo branding |
| `branding.removeUsers` | `duo.api.branding.removeUsers` | `destructive` | Remove Users for Duo branding |
| `branding.saveDraft` | `duo.api.branding.saveDraft` | `write` | Create Draft for Duo branding |
| `branding.setCustomMessaging` | `duo.api.branding.setCustomMessaging` | `write` | Create Custom Messaging for Duo branding |
| `branding.update` | `duo.api.branding.update` | `destructive` | Create for Duo branding |
| `branding.updateUsers` | `duo.api.branding.updateUsers` | `write` | Update Users for Duo branding |
| `desktopAuthenticators.createSharedDeviceAuth` | `duo.api.desktopAuthenticators.createSharedDeviceAuth` | `destructive` | Create Shared Device Auth for Duo desktopAuthenticators |
| `desktopAuthenticators.get` | `duo.api.desktopAuthenticators.get` | `read` | Get for Duo desktopAuthenticators |
| `desktopAuthenticators.getSharedDeviceAuth` | `duo.api.desktopAuthenticators.getSharedDeviceAuth` | `read` | Get Shared Device Auth for Duo desktopAuthenticators |
| `desktopAuthenticators.list` | `duo.api.desktopAuthenticators.list` | `read` | List for Duo desktopAuthenticators |
| `desktopAuthenticators.listSharedDeviceAuth` | `duo.api.desktopAuthenticators.listSharedDeviceAuth` | `read` | List Shared Device Auth for Duo desktopAuthenticators |
| `desktopAuthenticators.remove` | `duo.api.desktopAuthenticators.remove` | `destructive` | Remove for Duo desktopAuthenticators |
| `desktopAuthenticators.removeSharedDeviceAuth` | `duo.api.desktopAuthenticators.removeSharedDeviceAuth` | `destructive` | Remove Shared Device Auth for Duo desktopAuthenticators |
| `desktopAuthenticators.updateSharedDeviceAuth` | `duo.api.desktopAuthenticators.updateSharedDeviceAuth` | `destructive` | Update Shared Device Auth for Duo desktopAuthenticators |
| `endpoints.get` | `duo.api.endpoints.get` | `read` | Get a single record from Duo endpoints |
| `endpoints.list` | `duo.api.endpoints.list` | `read` | List Duo endpoints |
| `groups.create` | `duo.api.groups.create` | `destructive` | Create for Duo groups |
| `groups.get` | `duo.api.groups.get` | `read` | Get a single record from Duo groups |
| `groups.list` | `duo.api.groups.list` | `read` | List Duo groups |
| `groups.listUsers` | `duo.api.groups.listUsers` | `read` | Read Duo groups users |
| `groups.remove` | `duo.api.groups.remove` | `destructive` | Remove for Duo groups |
| `groups.update` | `duo.api.groups.update` | `destructive` | Update for Duo groups |
| `identityVerification.cancel` | `duo.api.identityVerification.cancel` | `destructive` | Create Cancel for Duo identityVerification |
| `identityVerification.getStatus` | `duo.api.identityVerification.getStatus` | `read` | List Status for Duo identityVerification |
| `info.getAuthenticationAttempts` | `duo.api.info.getAuthenticationAttempts` | `read` | Authentication Attempts for Duo info |
| `info.getDashboardSummary` | `duo.api.info.getDashboardSummary` | `read` | Read Duo info dashboard Summary |
| `info.getSummary` | `duo.api.info.getSummary` | `read` | Get info summary in Duo (summary) |
| `info.getTelephonyCreditsUsed` | `duo.api.info.getTelephonyCreditsUsed` | `read` | Read Duo info telephony Credits Used |
| `info.getUserAuthenticationAttempts` | `duo.api.info.getUserAuthenticationAttempts` | `read` | User Authentication Attempts for Duo info |
| `integrations.create` | `duo.api.integrations.create` | `destructive` | Create for Duo integrations |
| `integrations.get` | `duo.api.integrations.get` | `read` | Get for Duo integrations |
| `integrations.list` | `duo.api.integrations.list` | `read` | List for Duo integrations |
| `integrations.remove` | `duo.api.integrations.remove` | `destructive` | Remove for Duo integrations |
| `integrations.update` | `duo.api.integrations.update` | `destructive` | Update for Duo integrations |
| `logs.getActivity` | `duo.api.logs.getActivity` | `read` | Activity for Duo logs |
| `logs.getAdministrator` | `duo.api.logs.getAdministrator` | `read` | Administrator for Duo logs |
| `logs.getAuthentication` | `duo.api.logs.getAuthentication` | `read` | Authentication for Duo logs |
| `logs.getAuthorization` | `duo.api.logs.getAuthorization` | `read` | Authorization for Duo logs |
| `logs.getOfflineEnrollment` | `duo.api.logs.getOfflineEnrollment` | `read` | Offline Enrollment for Duo logs |
| `logs.getTelephony` | `duo.api.logs.getTelephony` | `read` | Telephony for Duo logs |
| `nonHumanIdentities.get` | `duo.api.nonHumanIdentities.get` | `read` | Get for Duo nonHumanIdentities |
| `nonHumanIdentities.list` | `duo.api.nonHumanIdentities.list` | `read` | List for Duo nonHumanIdentities |
| `passport.getConfig` | `duo.api.passport.getConfig` | `read` | List Config for Duo passport |
| `passport.updateConfig` | `duo.api.passport.updateConfig` | `destructive` | Create Config for Duo passport |
| `phones.create` | `duo.api.phones.create` | `destructive` | Create for Duo phones |
| `phones.get` | `duo.api.phones.get` | `read` | Get a single record from Duo phones |
| `phones.list` | `duo.api.phones.list` | `read` | List Duo phones |
| `phones.remove` | `duo.api.phones.remove` | `destructive` | Remove for Duo phones |
| `phones.sendSmsActivation` | `duo.api.phones.sendSmsActivation` | `destructive` | Create Send Sms Activation for Duo phones |
| `phones.sendSmsInstallation` | `duo.api.phones.sendSmsInstallation` | `destructive` | Create Send Sms Installation for Duo phones |
| `phones.setQuarantineStatus` | `duo.api.phones.setQuarantineStatus` | `destructive` | Create Quarantine Status for Duo phones |
| `phones.update` | `duo.api.phones.update` | `destructive` | Update for Duo phones |
| `policies.calculate` | `duo.api.policies.calculate` | `read` | List Calculate for Duo policies |
| `policies.copy` | `duo.api.policies.copy` | `destructive` | Create Copy for Duo policies |
| `policies.create` | `duo.api.policies.create` | `destructive` | Create for Duo policies |
| `policies.get` | `duo.api.policies.get` | `read` | Get for Duo policies |
| `policies.getGlobal` | `duo.api.policies.getGlobal` | `read` | List Global for Duo policies |
| `policies.getSummary` | `duo.api.policies.getSummary` | `read` | List Summary for Duo policies |
| `policies.list` | `duo.api.policies.list` | `read` | List for Duo policies |
| `policies.remove` | `duo.api.policies.remove` | `destructive` | Remove for Duo policies |
| `policies.update` | `duo.api.policies.update` | `destructive` | Update for Duo policies |
| `policies.updateMany` | `duo.api.policies.updateMany` | `destructive` | Update Update for Duo policies |
| `registeredDevices.block` | `duo.api.registeredDevices.block` | `destructive` | Create Blocked for Duo registeredDevices |
| `registeredDevices.get` | `duo.api.registeredDevices.get` | `read` | Get for Duo registeredDevices |
| `registeredDevices.getBlocked` | `duo.api.registeredDevices.getBlocked` | `read` | Get a single record from Duo registered Devices |
| `registeredDevices.list` | `duo.api.registeredDevices.list` | `read` | List Duo registered Devices |
| `registeredDevices.listBlocked` | `duo.api.registeredDevices.listBlocked` | `read` | Read Duo registered Devices blocked |
| `registeredDevices.remove` | `duo.api.registeredDevices.remove` | `destructive` | Remove for Duo registeredDevices |
| `registeredDevices.unblock` | `duo.api.registeredDevices.unblock` | `destructive` | Remove Blocked for Duo registeredDevices |
| `registeredDevices.unblockMany` | `duo.api.registeredDevices.unblockMany` | `destructive` | Remove Blocked for Duo registeredDevices |
| `registeredDevices.updateBlock` | `duo.api.registeredDevices.updateBlock` | `destructive` | Update Blocked for Duo registeredDevices |
| `settings.get` | `duo.api.settings.get` | `read` | List for Duo settings |
| `settings.update` | `duo.api.settings.update` | `destructive` | Create for Duo settings |
| `tokens.create` | `duo.api.tokens.create` | `destructive` | Create for Duo tokens |
| `tokens.get` | `duo.api.tokens.get` | `read` | Get for Duo tokens |
| `tokens.list` | `duo.api.tokens.list` | `read` | List for Duo tokens |
| `tokens.remove` | `duo.api.tokens.remove` | `destructive` | Remove for Duo tokens |
| `trustMonitor.listEvents` | `duo.api.trustMonitor.listEvents` | `read` | List Events for Duo trustMonitor |
| `users.assignPhone` | `duo.api.users.assignPhone` | `destructive` | Create Phones for Duo users |
| `users.assignToken` | `duo.api.users.assignToken` | `destructive` | Create Tokens for Duo users |
| `users.create` | `duo.api.users.create` | `destructive` | Create for Duo users |
| `users.enroll` | `duo.api.users.enroll` | `destructive` | Enroll for Duo users |
| `users.get` | `duo.api.users.get` | `read` | Get a single record from Duo users |
| `users.joinGroup` | `duo.api.users.joinGroup` | `destructive` | Create Groups for Duo users |
| `users.list` | `duo.api.users.list` | `read` | List Duo users |
| `users.listDesktopAuthenticators` | `duo.api.users.listDesktopAuthenticators` | `read` | List Desktopauthenticators for Duo users |
| `users.listDirectorySyncs` | `duo.api.users.listDirectorySyncs` | `read` | List Directorysync for Duo users |
| `users.listGroups` | `duo.api.users.listGroups` | `read` | Read Duo users groups |
| `users.listPhones` | `duo.api.users.listPhones` | `read` | Read Duo users phones |
| `users.listTokens` | `duo.api.users.listTokens` | `read` | List Tokens for Duo users |
| `users.listWebAuthnCredentials` | `duo.api.users.listWebAuthnCredentials` | `read` | List Webauthncredentials for Duo users |
| `users.remove` | `duo.api.users.remove` | `destructive` | Remove for Duo users |
| `users.removeGroups` | `duo.api.users.removeGroups` | `destructive` | Remove Groups for Duo users |
| `users.removePhones` | `duo.api.users.removePhones` | `destructive` | Remove Phones for Duo users |
| `users.removeTokens` | `duo.api.users.removeTokens` | `destructive` | Remove Tokens for Duo users |
| `users.restoreMany` | `duo.api.users.restoreMany` | `destructive` | Create Bulk Restore for Duo users |
| `users.syncUser` | `duo.api.users.syncUser` | `destructive` | Create Syncuser for Duo users |
| `users.trashMany` | `duo.api.users.trashMany` | `destructive` | Create Bulk Send To Trash for Duo users |
| `users.update` | `duo.api.users.update` | `destructive` | Update for Duo users |
| `webauthncredentials.get` | `duo.api.webauthncredentials.get` | `read` | Get for Duo webauthncredentials |
| `webauthncredentials.list` | `duo.api.webauthncredentials.list` | `read` | List for Duo webauthncredentials |
| `webauthncredentials.remove` | `duo.api.webauthncredentials.remove` | `destructive` | Remove for Duo webauthncredentials |

## Auth

Secret key from the Duo Admin API application.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/duo

## License

Apache-2.0
