# @corsair-dev/sophoscentral

Manage Sophos Central policies, scanning and network exclusions, allowed and blocked apps, and endpoint isolation. Read endpoints, groups and alerts, and act on alerts.

## Install

```bash
pnpm add @corsair-dev/sophoscentral
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `alerts.act` | `sophoscentral.api.alerts.act` | `destructive` | Take one of an alert's allowedActions, such as acknowledge, cleanVirus or clearThreat. Some actions message the user. |
| `alerts.get` | `sophoscentral.api.alerts.get` | `read` | Read an alert by ID with its severity, category and raised time. |
| `alerts.list` | `sophoscentral.api.alerts.list` | `read` | List alert metadata for a tenant. Use the next key to read a later page of the filtered results. |
| `allowedItems.create` | `sophoscentral.api.allowedItems.create` | `destructive` | Allow an application on every endpoint by path, SHA-256 or certificate signer, so detections stop blocking it. |
| `allowedItems.delete` | `sophoscentral.api.allowedItems.delete` | `destructive` | Stop allowing an application. Detections can block it again. |
| `allowedItems.get` | `sophoscentral.api.allowedItems.get` | `read` | Get one allowed application by ID. |
| `allowedItems.list` | `sophoscentral.api.allowedItems.list` | `read` | List applications allowed on every endpoint by path, SHA-256 or certificate signer. |
| `allowedItems.update` | `sophoscentral.api.allowedItems.update` | `write` | Change the comment on an allowed application. |
| `blockedItems.create` | `sophoscentral.api.blockedItems.create` | `write` | Block an application on every endpoint by its SHA-256. |
| `blockedItems.delete` | `sophoscentral.api.blockedItems.delete` | `destructive` | Unblock an application. |
| `blockedItems.get` | `sophoscentral.api.blockedItems.get` | `read` | Get one blocked application by ID. |
| `blockedItems.list` | `sophoscentral.api.blockedItems.list` | `read` | List applications blocked on every endpoint by SHA-256. |
| `endpointGroups.addEndpoints` | `sophoscentral.api.endpointGroups.addEndpoints` | `destructive` | Add endpoints to a group by ID. Reports IDs it could not find or of the wrong type. |
| `endpointGroups.create` | `sophoscentral.api.endpointGroups.create` | `write` | Create an empty computer or server group. Endpoints keep their current group assignments. |
| `endpointGroups.delete` | `sophoscentral.api.endpointGroups.delete` | `destructive` | Delete an endpoint group. Its endpoints stay in Sophos Central, outside the group. |
| `endpointGroups.get` | `sophoscentral.api.endpointGroups.get` | `read` | Get the metadata and current endpoint count for a group. |
| `endpointGroups.list` | `sophoscentral.api.endpointGroups.list` | `read` | List endpoint groups with numbered pagination and optional group-type filtering. |
| `endpointGroups.listByType` | `sophoscentral.api.endpointGroups.listByType` | `read` | List numbered pages of endpoint groups of the requested computer or server type. |
| `endpointGroups.listEndpoints` | `sophoscentral.api.endpointGroups.listEndpoints` | `read` | List endpoints in the selected group. Send the returned next key to read another page. |
| `endpointGroups.removeEndpoint` | `sophoscentral.api.endpointGroups.removeEndpoint` | `destructive` | Remove one endpoint from a group. The endpoint stays in Sophos Central. |
| `endpointGroups.removeEndpoints` | `sophoscentral.api.endpointGroups.removeEndpoints` | `destructive` | Remove up to 50 endpoints from a group by ID. The endpoints stay in Sophos Central. |
| `endpointGroups.update` | `sophoscentral.api.endpointGroups.update` | `write` | Change the display name, description or both for an existing endpoint group. |
| `endpoints.get` | `sophoscentral.api.endpoints.get` | `read` | Get operating system, group membership and health metadata for one managed endpoint. |
| `endpoints.getAdaptiveProtection` | `sophoscentral.api.endpoints.getAdaptiveProtection` | `read` | Read the actual and desired states of Adaptive Attack Protection for one endpoint. |
| `endpoints.getIsolation` | `sophoscentral.api.endpoints.getIsolation` | `read` | Read whether isolation is requested for an endpoint (enabled is the desired state, not proof the endpoint is cut off) and when it was last turned on or off. |
| `endpoints.list` | `sophoscentral.api.endpoints.list` | `read` | List managed endpoint inventory and health. Use pages.nextKey as pageFromKey for the next page. |
| `endpoints.requestUpdateCheck` | `sophoscentral.api.endpoints.requestUpdateCheck` | `write` | Ask an endpoint to check for current protection data and agent updates. |
| `endpoints.scan` | `sophoscentral.api.endpoints.scan` | `write` | Request an endpoint protection scan and return the request status. |
| `endpoints.updateIsolation` | `sophoscentral.api.endpoints.updateIsolation` | `destructive` | Request isolation of one endpoint from the network, or its end. The reply is the requested state; the endpoint applies it when it next checks in. |
| `endpoints.updateIsolationMany` | `sophoscentral.api.endpoints.updateIsolationMany` | `destructive` | Request isolation of up to 500 endpoints from the network, or its end, in one call. Isolation exclusions still pass. Check per-endpoint errors in the reply. |
| `intrusionPreventionExclusions.create` | `sophoscentral.api.intrusionPreventionExclusions.create` | `destructive` | Exclude traffic from intrusion prevention checks by local or remote ports, remote addresses and direction. |
| `intrusionPreventionExclusions.delete` | `sophoscentral.api.intrusionPreventionExclusions.delete` | `destructive` | Delete an intrusion prevention exclusion. |
| `intrusionPreventionExclusions.get` | `sophoscentral.api.intrusionPreventionExclusions.get` | `read` | Get one intrusion prevention exclusion by ID. |
| `intrusionPreventionExclusions.list` | `sophoscentral.api.intrusionPreventionExclusions.list` | `read` | List global intrusion prevention exclusions by ports, addresses and direction. |
| `intrusionPreventionExclusions.update` | `sophoscentral.api.intrusionPreventionExclusions.update` | `destructive` | Change the ports, addresses, direction or comment of an intrusion prevention exclusion. |
| `isolationExclusions.create` | `sophoscentral.api.isolationExclusions.create` | `destructive` | Let isolated endpoints keep some traffic, by ports, remote addresses and direction. |
| `isolationExclusions.delete` | `sophoscentral.api.isolationExclusions.delete` | `destructive` | Delete an isolation exclusion. Isolated endpoints lose that traffic. |
| `isolationExclusions.get` | `sophoscentral.api.isolationExclusions.get` | `read` | Get one isolation exclusion by ID. |
| `isolationExclusions.list` | `sophoscentral.api.isolationExclusions.list` | `read` | List the traffic isolated endpoints may still send or receive. |
| `isolationExclusions.update` | `sophoscentral.api.isolationExclusions.update` | `destructive` | Change the ports, addresses, direction or comment of an isolation exclusion. |
| `peripherals.get` | `sophoscentral.api.peripherals.get` | `read` | Read the model, type and last recorded action for a detected peripheral. |
| `peripherals.list` | `sophoscentral.api.peripherals.list` | `read` | List detected peripherals by numbered page. Returns model, type and observation timestamps. |
| `policies.clone` | `sophoscentral.api.policies.clone` | `destructive` | Copy a policy and its settings under a new name. Check enabled and appliesTo in the reply: the copy can be live for the same endpoints. |
| `policies.cloneBase` | `sophoscentral.api.policies.cloneBase` | `destructive` | Copy the base policy of a policy type into a new named policy. Check enabled and appliesTo in the reply before relying on it. |
| `policies.create` | `sophoscentral.api.policies.create` | `destructive` | Create a policy, such as a server-threat-protection policy, with assignments and settings such as scanning exclusions in endpoint.threat-protection.exclusions.scanning. |
| `policies.delete` | `sophoscentral.api.policies.delete` | `destructive` | Delete a policy. Its endpoints fall back to the next matching policy or the base policy. |
| `policies.get` | `sophoscentral.api.policies.get` | `read` | Get one policy with its assignments and every setting value. |
| `policies.getBase` | `sophoscentral.api.policies.getBase` | `read` | Get the base policy of a policy type: the settings endpoints use when no other policy applies. |
| `policies.getBaseSetting` | `sophoscentral.api.policies.getBaseSetting` | `read` | Get one setting of the base policy of a policy type. |
| `policies.getBaseSettings` | `sophoscentral.api.policies.getBaseSettings` | `read` | Get every setting of the base policy of a policy type. |
| `policies.getSetting` | `sophoscentral.api.policies.getSetting` | `read` | Get one setting of a policy by its setting key. |
| `policies.getSettings` | `sophoscentral.api.policies.getSettings` | `read` | Get every setting of a policy, keyed by setting key. |
| `policies.getSettingsMetadata` | `sophoscentral.api.policies.getSettingsMetadata` | `read` | List the setting keys, value types and defaults each policy type accepts. Use it before writing settings. |
| `policies.list` | `sophoscentral.api.policies.list` | `read` | List policies with their type, priority, assignments and settings. Filter by policyType. |
| `policies.resetBaseSetting` | `sophoscentral.api.policies.resetBaseSetting` | `destructive` | Reset one setting of the base policy of a policy type to its Sophos default. |
| `policies.resetBaseSettings` | `sophoscentral.api.policies.resetBaseSettings` | `destructive` | Reset every setting of the base policy of a policy type to the Sophos defaults. |
| `policies.resetSetting` | `sophoscentral.api.policies.resetSetting` | `destructive` | Reset one setting of a policy to its Sophos default. The custom value is lost. |
| `policies.resetSettings` | `sophoscentral.api.policies.resetSettings` | `destructive` | Reset every setting of a policy to the Sophos defaults. Custom values, exclusions included, are lost. |
| `policies.update` | `sophoscentral.api.policies.update` | `destructive` | Rename, reprioritize, turn on or off, reassign, or change settings of a policy. addAppliesTo and removeAppliesTo change assignments without replacing them. |
| `policies.updateBase` | `sophoscentral.api.policies.updateBase` | `destructive` | Change settings of the base policy of a policy type. It applies to every endpoint with no other policy. |
| `policies.updateBaseSetting` | `sophoscentral.api.policies.updateBaseSetting` | `destructive` | Change one setting of the base policy of a policy type. |
| `policies.updateBaseSettings` | `sophoscentral.api.policies.updateBaseSettings` | `destructive` | Change some settings of the base policy of a policy type. Settings left out keep their values. |
| `policies.updateSettings` | `sophoscentral.api.policies.updateSettings` | `destructive` | Change some settings of a policy. Settings left out keep their values. An array value, such as a scanning exclusion list, replaces the whole list. |
| `roles.get` | `sophoscentral.api.roles.get` | `read` | Read a role and its assigned permission-set names by role ID. |
| `roles.list` | `sophoscentral.api.roles.list` | `read` | List Sophos Central roles and their permission-set names. |
| `scanningExclusions.create` | `sophoscentral.api.scanningExclusions.create` | `destructive` | Add a global scanning exclusion for every endpoint: a path (end a folder with \\), a process, a website or a PUA name. Use a policy setting to exclude for some servers only. |
| `scanningExclusions.delete` | `sophoscentral.api.scanningExclusions.delete` | `destructive` | Delete a global scanning exclusion. Endpoints scan that item again. |
| `scanningExclusions.get` | `sophoscentral.api.scanningExclusions.get` | `read` | Get one global scanning exclusion by ID. |
| `scanningExclusions.list` | `sophoscentral.api.scanningExclusions.list` | `read` | List global scanning exclusions (files, folders, processes, websites, PUAs) that apply to every endpoint. |
| `scanningExclusions.update` | `sophoscentral.api.scanningExclusions.update` | `destructive` | Change the value, scan mode or comment of a global scanning exclusion. |
| `settings.getEventJournal` | `sophoscentral.api.settings.getEventJournal` | `read` | Read the event journal disk limits and whether recommended settings apply to an endpoint type. |
| `settings.getTamperProtection` | `sophoscentral.api.settings.getTamperProtection` | `read` | Read whether the tenant has enabled global tamper protection. |
| `userGroups.get` | `sophoscentral.api.userGroups.get` | `read` | Get the display metadata for a directory group by its ID. |
| `userGroups.list` | `sophoscentral.api.userGroups.list` | `read` | List directory group metadata with numbered pagination. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/sophoscentral

## License

Apache-2.0
