# @corsair-dev/microsoftintune

Connect Microsoft Intune to Corsair with 39 operations.

## Install

```bash
pnpm add @corsair-dev/microsoftintune
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `detectedApps.create` | `microsoftintune.api.detectedApps.create` | `write` | Create new navigation property to detectedApps for deviceManagement. |
| `detectedApps.delete` | `microsoftintune.api.detectedApps.delete` | `destructive` | Delete navigation property detectedApps for deviceManagement. |
| `detectedApps.get` | `microsoftintune.api.detectedApps.get` | `read` | Get detectedApps from deviceManagement. |
| `detectedApps.list` | `microsoftintune.api.detectedApps.list` | `read` | Get detectedApps from deviceManagement. |
| `detectedApps.listManagedDevices` | `microsoftintune.api.detectedApps.listManagedDevices` | `read` | Get managedDevices from deviceManagement. |
| `detectedApps.update` | `microsoftintune.api.detectedApps.update` | `write` | Update the navigation property detectedApps in deviceManagement. |
| `deviceCompliancePolicies.assign` | `microsoftintune.api.deviceCompliancePolicies.assign` | `destructive` | Invoke action assign. |
| `deviceCompliancePolicies.get` | `microsoftintune.api.deviceCompliancePolicies.get` | `read` | Get deviceCompliancePolicies from deviceManagement. |
| `deviceCompliancePolicies.list` | `microsoftintune.api.deviceCompliancePolicies.list` | `read` | Get deviceCompliancePolicies from deviceManagement. |
| `deviceConfigurations.assign` | `microsoftintune.api.deviceConfigurations.assign` | `destructive` | Invoke action assign. |
| `deviceConfigurations.get` | `microsoftintune.api.deviceConfigurations.get` | `read` | Get deviceConfigurations from deviceManagement. |
| `deviceConfigurations.list` | `microsoftintune.api.deviceConfigurations.list` | `read` | Get deviceConfigurations from deviceManagement. |
| `deviceEnrollmentConfigurations.assign` | `microsoftintune.api.deviceEnrollmentConfigurations.assign` | `destructive` | Invoke action assign. |
| `deviceEnrollmentConfigurations.get` | `microsoftintune.api.deviceEnrollmentConfigurations.get` | `read` | Get deviceEnrollmentConfigurations from deviceManagement. |
| `deviceEnrollmentConfigurations.list` | `microsoftintune.api.deviceEnrollmentConfigurations.list` | `read` | Get deviceEnrollmentConfigurations from deviceManagement. |
| `managedDevices.create` | `microsoftintune.api.managedDevices.create` | `write` | Create new navigation property to managedDevices for deviceManagement. |
| `managedDevices.delete` | `microsoftintune.api.managedDevices.delete` | `destructive` | Delete navigation property managedDevices for deviceManagement. |
| `managedDevices.get` | `microsoftintune.api.managedDevices.get` | `read` | Get managedDevices from deviceManagement. |
| `managedDevices.list` | `microsoftintune.api.managedDevices.list` | `read` | Get managedDevices from deviceManagement. |
| `managedDevices.rebootNow` | `microsoftintune.api.managedDevices.rebootNow` | `destructive` | Invoke action rebootNow. |
| `managedDevices.retire` | `microsoftintune.api.managedDevices.retire` | `destructive` | Invoke action retire. |
| `managedDevices.syncDevice` | `microsoftintune.api.managedDevices.syncDevice` | `write` | Invoke action syncDevice. |
| `managedDevices.update` | `microsoftintune.api.managedDevices.update` | `write` | Update the navigation property managedDevices in deviceManagement. |
| `managedDevices.wipe` | `microsoftintune.api.managedDevices.wipe` | `destructive` | Invoke action wipe in Microsoft Intune using the documented API. |
| `mobileAppConfigurations.assign` | `microsoftintune.api.mobileAppConfigurations.assign` | `destructive` | Invoke action assign. |
| `mobileAppConfigurations.get` | `microsoftintune.api.mobileAppConfigurations.get` | `read` | Get mobileAppConfigurations from deviceAppManagement. |
| `mobileAppConfigurations.list` | `microsoftintune.api.mobileAppConfigurations.list` | `read` | Get mobileAppConfigurations from deviceAppManagement. |
| `mobileApps.assign` | `microsoftintune.api.mobileApps.assign` | `destructive` | Invoke action assign. |
| `mobileApps.get` | `microsoftintune.api.mobileApps.get` | `read` | Get mobileApps from deviceAppManagement. |
| `mobileApps.list` | `microsoftintune.api.mobileApps.list` | `read` | Get mobileApps from deviceAppManagement. |
| `notificationMessageTemplates.create` | `microsoftintune.api.notificationMessageTemplates.create` | `write` | Create new navigation property to notificationMessageTemplates for deviceManagement. |
| `notificationMessageTemplates.delete` | `microsoftintune.api.notificationMessageTemplates.delete` | `destructive` | Delete navigation property notificationMessageTemplates for deviceManagement. |
| `notificationMessageTemplates.get` | `microsoftintune.api.notificationMessageTemplates.get` | `read` | Get notificationMessageTemplates from deviceManagement. |
| `notificationMessageTemplates.list` | `microsoftintune.api.notificationMessageTemplates.list` | `read` | Get notificationMessageTemplates from deviceManagement. |
| `notificationMessageTemplates.update` | `microsoftintune.api.notificationMessageTemplates.update` | `write` | Update the navigation property notificationMessageTemplates in deviceManagement. |
| `windowsAutopilotDeviceIdentities.create` | `microsoftintune.api.windowsAutopilotDeviceIdentities.create` | `write` | Create new navigation property to windowsAutopilotDeviceIdentities for deviceManagement. |
| `windowsAutopilotDeviceIdentities.delete` | `microsoftintune.api.windowsAutopilotDeviceIdentities.delete` | `destructive` | Delete navigation property windowsAutopilotDeviceIdentities for deviceManagement. |
| `windowsAutopilotDeviceIdentities.get` | `microsoftintune.api.windowsAutopilotDeviceIdentities.get` | `read` | Get windowsAutopilotDeviceIdentities from deviceManagement. |
| `windowsAutopilotDeviceIdentities.list` | `microsoftintune.api.windowsAutopilotDeviceIdentities.list` | `read` | Get windowsAutopilotDeviceIdentities from deviceManagement. |

## Auth

Auth: OAuth 2.0, Managed OAuth (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/microsoftintune

## License

Apache-2.0
