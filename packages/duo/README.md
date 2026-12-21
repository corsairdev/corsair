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
| `admins.allowedAuthMethods` | `duo.api.admins.allowedAuthMethods` | `read` | Read Duo admins allowed Auth Methods |
| `admins.create` | `duo.api.admins.create` | `destructive` | Create for Duo admins |
| `admins.createActivations` | `duo.api.admins.createActivations` | `destructive` | Create Activations for Duo admins |
| `admins.createAllowedAuthMethods` | `duo.api.admins.createAllowedAuthMethods` | `destructive` | Create Allowed Auth Methods for Duo admins |
| `admins.createClearInactivity` | `duo.api.admins.createClearInactivity` | `destructive` | Create Clear Inactivity for Duo admins |
| `admins.createEmail` | `duo.api.admins.createEmail` | `destructive` | Create Email for Duo admins |
| `admins.createPasswordMgmt` | `duo.api.admins.createPasswordMgmt` | `destructive` | Create Password Mgmt for Duo admins |
| `admins.createReset` | `duo.api.admins.createReset` | `destructive` | Create Reset for Duo admins |
| `admins.createSyncadmin` | `duo.api.admins.createSyncadmin` | `destructive` | Create Syncadmin for Duo admins |
| `admins.get` | `duo.api.admins.get` | `read` | Get a single record from Duo admins |
| `admins.list` | `duo.api.admins.list` | `read` | List Duo admins |
| `admins.listActivations` | `duo.api.admins.listActivations` | `read` | List Activations for Duo admins |
| `admins.listPasswordMgmt` | `duo.api.admins.listPasswordMgmt` | `read` | List Password Mgmt for Duo admins |
| `admins.listPasswordMgmt6` | `duo.api.admins.listPasswordMgmt6` | `read` | List Password Mgmt for Duo admins |
| `admins.remove` | `duo.api.admins.remove` | `destructive` | Remove for Duo admins |
| `admins.removeActivations` | `duo.api.admins.removeActivations` | `destructive` | Remove Activations for Duo admins |
| `admins.update` | `duo.api.admins.update` | `destructive` | Update for Duo admins |
| `agentClasses.get` | `duo.api.agentClasses.get` | `read` | Get for Duo agentClasses |
| `agentClasses.list` | `duo.api.agentClasses.list` | `read` | List for Duo agentClasses |
| `agentClasses.listAgentClientInstances` | `duo.api.agentClasses.listAgentClientInstances` | `read` | List Agent Client Instances for Duo agentClasses |
| `agentClasses.listAgentInstances` | `duo.api.agentClasses.listAgentInstances` | `read` | List Agent Instances for Duo agentClasses |
| `agentClientInstances.get` | `duo.api.agentClientInstances.get` | `read` | Get for Duo agentClientInstances |
| `agentClientInstances.list` | `duo.api.agentClientInstances.list` | `read` | List for Duo agentClientInstances |
| `agentInstances.list` | `duo.api.agentInstances.list` | `read` | List for Duo agentInstances |
| `billing.edition` | `duo.api.billing.edition` | `read` | Read Duo billing edition |
| `billing.telephonyCredits` | `duo.api.billing.telephonyCredits` | `read` | Read Duo billing telephony Credits |
| `billing.userLimit` | `duo.api.billing.userLimit` | `read` | Read Duo billing user Limit |
| `branding.create` | `duo.api.branding.create` | `destructive` | Create for Duo branding |
| `branding.createCustomMessaging` | `duo.api.branding.createCustomMessaging` | `destructive` | Create Custom Messaging for Duo branding |
| `branding.createDraft` | `duo.api.branding.createDraft` | `destructive` | Create Draft for Duo branding |
| `branding.createPublish` | `duo.api.branding.createPublish` | `destructive` | Create Publish for Duo branding |
| `branding.list` | `duo.api.branding.list` | `read` | List for Duo branding |
| `branding.listCustomMessaging` | `duo.api.branding.listCustomMessaging` | `read` | List Custom Messaging for Duo branding |
| `branding.listDraft` | `duo.api.branding.listDraft` | `read` | List Draft for Duo branding |
| `branding.removeUsers` | `duo.api.branding.removeUsers` | `destructive` | Remove Users for Duo branding |
| `branding.updateUsers` | `duo.api.branding.updateUsers` | `destructive` | Update Users for Duo branding |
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
| `groups.remove` | `duo.api.groups.remove` | `destructive` | Remove for Duo groups |
| `groups.update` | `duo.api.groups.update` | `destructive` | Update for Duo groups |
| `groups.users` | `duo.api.groups.users` | `read` | Read Duo groups users |
| `identityVerification.createCancel` | `duo.api.identityVerification.createCancel` | `destructive` | Create Cancel for Duo identityVerification |
| `identityVerification.listStatus` | `duo.api.identityVerification.listStatus` | `read` | List Status for Duo identityVerification |
| `info.authenticationAttempts` | `duo.api.info.authenticationAttempts` | `read` | Authentication Attempts for Duo info |
| `info.dashboardSummary` | `duo.api.info.dashboardSummary` | `read` | Read Duo info dashboard Summary |
| `info.summary` | `duo.api.info.summary` | `read` | Get info summary in Duo (summary) |
| `info.telephonyCreditsUsed` | `duo.api.info.telephonyCreditsUsed` | `read` | Read Duo info telephony Credits Used |
| `info.userAuthenticationAttempts` | `duo.api.info.userAuthenticationAttempts` | `read` | User Authentication Attempts for Duo info |
| `integrations.create` | `duo.api.integrations.create` | `destructive` | Create for Duo integrations |
| `integrations.get` | `duo.api.integrations.get` | `read` | Get for Duo integrations |
| `integrations.list` | `duo.api.integrations.list` | `read` | List for Duo integrations |
| `integrations.remove` | `duo.api.integrations.remove` | `destructive` | Remove for Duo integrations |
| `integrations.update` | `duo.api.integrations.update` | `destructive` | Update for Duo integrations |
| `logs.activity` | `duo.api.logs.activity` | `read` | Activity for Duo logs |
| `logs.administrator` | `duo.api.logs.administrator` | `read` | Administrator for Duo logs |
| `logs.authentication` | `duo.api.logs.authentication` | `read` | Authentication for Duo logs |
| `logs.authorization` | `duo.api.logs.authorization` | `read` | Authorization for Duo logs |
| `logs.offlineEnrollment` | `duo.api.logs.offlineEnrollment` | `read` | Offline Enrollment for Duo logs |
| `logs.telephony` | `duo.api.logs.telephony` | `read` | Telephony for Duo logs |
| `nonHumanIdentities.get` | `duo.api.nonHumanIdentities.get` | `read` | Get for Duo nonHumanIdentities |
| `nonHumanIdentities.list` | `duo.api.nonHumanIdentities.list` | `read` | List for Duo nonHumanIdentities |
| `passport.createConfig` | `duo.api.passport.createConfig` | `destructive` | Create Config for Duo passport |
| `passport.listConfig` | `duo.api.passport.listConfig` | `read` | List Config for Duo passport |
| `phones.create` | `duo.api.phones.create` | `destructive` | Create for Duo phones |
| `phones.createQuarantineStatus` | `duo.api.phones.createQuarantineStatus` | `destructive` | Create Quarantine Status for Duo phones |
| `phones.createSendSmsActivation` | `duo.api.phones.createSendSmsActivation` | `destructive` | Create Send Sms Activation for Duo phones |
| `phones.createSendSmsInstallation` | `duo.api.phones.createSendSmsInstallation` | `destructive` | Create Send Sms Installation for Duo phones |
| `phones.get` | `duo.api.phones.get` | `read` | Get a single record from Duo phones |
| `phones.list` | `duo.api.phones.list` | `read` | List Duo phones |
| `phones.remove` | `duo.api.phones.remove` | `destructive` | Remove for Duo phones |
| `phones.update` | `duo.api.phones.update` | `destructive` | Update for Duo phones |
| `policies.create` | `duo.api.policies.create` | `destructive` | Create for Duo policies |
| `policies.createCopy` | `duo.api.policies.createCopy` | `destructive` | Create Copy for Duo policies |
| `policies.get` | `duo.api.policies.get` | `read` | Get for Duo policies |
| `policies.list` | `duo.api.policies.list` | `read` | List for Duo policies |
| `policies.listCalculate` | `duo.api.policies.listCalculate` | `read` | List Calculate for Duo policies |
| `policies.listGlobal` | `duo.api.policies.listGlobal` | `read` | List Global for Duo policies |
| `policies.listSummary` | `duo.api.policies.listSummary` | `read` | List Summary for Duo policies |
| `policies.remove` | `duo.api.policies.remove` | `destructive` | Remove for Duo policies |
| `policies.update` | `duo.api.policies.update` | `destructive` | Update for Duo policies |
| `policies.updateUpdate` | `duo.api.policies.updateUpdate` | `destructive` | Update Update for Duo policies |
| `registeredDevices.blocked` | `duo.api.registeredDevices.blocked` | `read` | Read Duo registered Devices blocked |
| `registeredDevices.createBlocked` | `duo.api.registeredDevices.createBlocked` | `destructive` | Create Blocked for Duo registeredDevices |
| `registeredDevices.get` | `duo.api.registeredDevices.get` | `read` | Get for Duo registeredDevices |
| `registeredDevices.getBlocked` | `duo.api.registeredDevices.getBlocked` | `read` | Get a single record from Duo registered Devices |
| `registeredDevices.list` | `duo.api.registeredDevices.list` | `read` | List Duo registered Devices |
| `registeredDevices.remove` | `duo.api.registeredDevices.remove` | `destructive` | Remove for Duo registeredDevices |
| `registeredDevices.removeBlocked` | `duo.api.registeredDevices.removeBlocked` | `destructive` | Remove Blocked for Duo registeredDevices |
| `registeredDevices.removeBlocked6` | `duo.api.registeredDevices.removeBlocked6` | `destructive` | Remove Blocked for Duo registeredDevices |
| `registeredDevices.updateBlocked` | `duo.api.registeredDevices.updateBlocked` | `destructive` | Update Blocked for Duo registeredDevices |
| `settings.create` | `duo.api.settings.create` | `destructive` | Create for Duo settings |
| `settings.list` | `duo.api.settings.list` | `read` | List for Duo settings |
| `tokens.create` | `duo.api.tokens.create` | `destructive` | Create for Duo tokens |
| `tokens.get` | `duo.api.tokens.get` | `read` | Get for Duo tokens |
| `tokens.list` | `duo.api.tokens.list` | `read` | List for Duo tokens |
| `tokens.remove` | `duo.api.tokens.remove` | `destructive` | Remove for Duo tokens |
| `trustMonitor.listEvents` | `duo.api.trustMonitor.listEvents` | `read` | List Events for Duo trustMonitor |
| `users.create` | `duo.api.users.create` | `destructive` | Create for Duo users |
| `users.createBulkRestore` | `duo.api.users.createBulkRestore` | `destructive` | Create Bulk Restore for Duo users |
| `users.createBulkSendToTrash` | `duo.api.users.createBulkSendToTrash` | `destructive` | Create Bulk Send To Trash for Duo users |
| `users.createGroups` | `duo.api.users.createGroups` | `destructive` | Create Groups for Duo users |
| `users.createPhones` | `duo.api.users.createPhones` | `destructive` | Create Phones for Duo users |
| `users.createSyncuser` | `duo.api.users.createSyncuser` | `destructive` | Create Syncuser for Duo users |
| `users.createTokens` | `duo.api.users.createTokens` | `destructive` | Create Tokens for Duo users |
| `users.enroll` | `duo.api.users.enroll` | `destructive` | Enroll for Duo users |
| `users.get` | `duo.api.users.get` | `read` | Get a single record from Duo users |
| `users.groups` | `duo.api.users.groups` | `read` | Read Duo users groups |
| `users.list` | `duo.api.users.list` | `read` | List Duo users |
| `users.listDesktopauthenticators` | `duo.api.users.listDesktopauthenticators` | `read` | List Desktopauthenticators for Duo users |
| `users.listDirectorysync` | `duo.api.users.listDirectorysync` | `read` | List Directorysync for Duo users |
| `users.listTokens` | `duo.api.users.listTokens` | `read` | List Tokens for Duo users |
| `users.listWebauthncredentials` | `duo.api.users.listWebauthncredentials` | `read` | List Webauthncredentials for Duo users |
| `users.phones` | `duo.api.users.phones` | `read` | Read Duo users phones |
| `users.remove` | `duo.api.users.remove` | `destructive` | Remove for Duo users |
| `users.removeGroups` | `duo.api.users.removeGroups` | `destructive` | Remove Groups for Duo users |
| `users.removePhones` | `duo.api.users.removePhones` | `destructive` | Remove Phones for Duo users |
| `users.removeTokens` | `duo.api.users.removeTokens` | `destructive` | Remove Tokens for Duo users |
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
