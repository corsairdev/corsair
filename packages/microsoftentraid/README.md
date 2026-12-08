# @corsair-dev/microsoftentraid

Connect Microsoft Entra ID to Corsair with 55 operations.

## Install

```bash
pnpm add @corsair-dev/microsoftentraid
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `applications.addOwner` | `microsoftentraid.api.applications.addOwner` | `destructive` | Add owner in Microsoft Entra ID using the documented API. |
| `applications.create` | `microsoftentraid.api.applications.create` | `write` | Create application in Microsoft Entra ID using the documented API. |
| `applications.delete` | `microsoftentraid.api.applications.delete` | `destructive` | Delete application in Microsoft Entra ID using the documented API. |
| `applications.delta` | `microsoftentraid.api.applications.delta` | `read` | Invoke function delta. |
| `applications.get` | `microsoftentraid.api.applications.get` | `read` | Get application in Microsoft Entra ID using the documented API. |
| `applications.list` | `microsoftentraid.api.applications.list` | `read` | List applications in Microsoft Entra ID using the documented API. |
| `applications.listOwners` | `microsoftentraid.api.applications.listOwners` | `read` | List owners of an application. |
| `applications.removeOwner` | `microsoftentraid.api.applications.removeOwner` | `destructive` | Remove application owner. |
| `applications.update` | `microsoftentraid.api.applications.update` | `write` | Upsert application in Microsoft Entra ID using the documented API. |
| `conditionalAccessPolicies.create` | `microsoftentraid.api.conditionalAccessPolicies.create` | `destructive` | Create conditionalAccessPolicy. |
| `conditionalAccessPolicies.delete` | `microsoftentraid.api.conditionalAccessPolicies.delete` | `destructive` | Delete conditionalAccessPolicy. |
| `conditionalAccessPolicies.get` | `microsoftentraid.api.conditionalAccessPolicies.get` | `read` | Get conditionalAccessPolicy. |
| `conditionalAccessPolicies.list` | `microsoftentraid.api.conditionalAccessPolicies.list` | `read` | List policies in Microsoft Entra ID using the documented API. |
| `conditionalAccessPolicies.update` | `microsoftentraid.api.conditionalAccessPolicies.update` | `destructive` | Update conditionalaccesspolicy. |
| `directoryRoles.activate` | `microsoftentraid.api.directoryRoles.activate` | `destructive` | Activate directoryRole. |
| `directoryRoles.addMember` | `microsoftentraid.api.directoryRoles.addMember` | `destructive` | Add directory role member. |
| `directoryRoles.delta` | `microsoftentraid.api.directoryRoles.delta` | `read` | Invoke function delta. |
| `directoryRoles.get` | `microsoftentraid.api.directoryRoles.get` | `read` | Get directoryRole in Microsoft Entra ID using the documented API. |
| `directoryRoles.list` | `microsoftentraid.api.directoryRoles.list` | `read` | List directoryRoles in Microsoft Entra ID using the documented API. |
| `directoryRoles.listMembers` | `microsoftentraid.api.directoryRoles.listMembers` | `read` | List members of a directory role. |
| `directoryRoles.removeMember` | `microsoftentraid.api.directoryRoles.removeMember` | `destructive` | Remove directory role member. |
| `groups.addMember` | `microsoftentraid.api.groups.addMember` | `destructive` | Add members in Microsoft Entra ID using the documented API. |
| `groups.addOwner` | `microsoftentraid.api.groups.addOwner` | `destructive` | Add owners in Microsoft Entra ID using the documented API. |
| `groups.create` | `microsoftentraid.api.groups.create` | `write` | Create group in Microsoft Entra ID using the documented API. |
| `groups.delete` | `microsoftentraid.api.groups.delete` | `destructive` | Delete group in Microsoft Entra ID using the documented API. |
| `groups.delta` | `microsoftentraid.api.groups.delta` | `read` | Invoke function delta. |
| `groups.get` | `microsoftentraid.api.groups.get` | `read` | Get group in Microsoft Entra ID using the documented API. |
| `groups.list` | `microsoftentraid.api.groups.list` | `read` | List groups in Microsoft Entra ID using the documented API. |
| `groups.listMembers` | `microsoftentraid.api.groups.listMembers` | `read` | List group members in Microsoft Entra ID using the documented API. |
| `groups.listMemberships` | `microsoftentraid.api.groups.listMemberships` | `read` | List group memberships. |
| `groups.listOwners` | `microsoftentraid.api.groups.listOwners` | `read` | List group owners in Microsoft Entra ID using the documented API. |
| `groups.listTransitiveMembers` | `microsoftentraid.api.groups.listTransitiveMembers` | `read` | List group transitive members. |
| `groups.listTransitiveMemberships` | `microsoftentraid.api.groups.listTransitiveMemberships` | `read` | List group transitive memberOf. |
| `groups.removeMember` | `microsoftentraid.api.groups.removeMember` | `destructive` | Remove member in Microsoft Entra ID using the documented API. |
| `groups.removeOwner` | `microsoftentraid.api.groups.removeOwner` | `destructive` | Remove group owner in Microsoft Entra ID using the documented API. |
| `groups.update` | `microsoftentraid.api.groups.update` | `write` | Upsert group in Microsoft Entra ID using the documented API. |
| `servicePrincipals.addOwner` | `microsoftentraid.api.servicePrincipals.addOwner` | `destructive` | servicePrincipal: Add owner. |
| `servicePrincipals.create` | `microsoftentraid.api.servicePrincipals.create` | `write` | Create servicePrincipal. |
| `servicePrincipals.delete` | `microsoftentraid.api.servicePrincipals.delete` | `destructive` | Delete servicePrincipal. |
| `servicePrincipals.delta` | `microsoftentraid.api.servicePrincipals.delta` | `read` | Invoke function delta. |
| `servicePrincipals.get` | `microsoftentraid.api.servicePrincipals.get` | `read` | Get servicePrincipal. |
| `servicePrincipals.list` | `microsoftentraid.api.servicePrincipals.list` | `read` | List servicePrincipals. |
| `servicePrincipals.listMemberships` | `microsoftentraid.api.servicePrincipals.listMemberships` | `read` | List servicePrincipal memberOf. |
| `servicePrincipals.listOwners` | `microsoftentraid.api.servicePrincipals.listOwners` | `read` | Get owners from servicePrincipals. |
| `servicePrincipals.listTransitiveMemberships` | `microsoftentraid.api.servicePrincipals.listTransitiveMemberships` | `read` | List servicePrincipal transitive memberOf. |
| `servicePrincipals.removeOwner` | `microsoftentraid.api.servicePrincipals.removeOwner` | `destructive` | Remove service principal owner. |
| `servicePrincipals.update` | `microsoftentraid.api.servicePrincipals.update` | `write` | Upsert servicePrincipal. |
| `users.create` | `microsoftentraid.api.users.create` | `destructive` | Create User in Microsoft Entra ID using the documented API. |
| `users.delete` | `microsoftentraid.api.users.delete` | `destructive` | Delete a user in Microsoft Entra ID using the documented API. |
| `users.delta` | `microsoftentraid.api.users.delta` | `read` | Invoke function delta. |
| `users.get` | `microsoftentraid.api.users.get` | `read` | Get a user in Microsoft Entra ID using the documented API. |
| `users.list` | `microsoftentraid.api.users.list` | `read` | List users in Microsoft Entra ID using the documented API. |
| `users.listMemberships` | `microsoftentraid.api.users.listMemberships` | `read` | List agentUser direct memberships. |
| `users.listTransitiveMemberships` | `microsoftentraid.api.users.listTransitiveMemberships` | `read` | List transitiveMemberOf. |
| `users.update` | `microsoftentraid.api.users.update` | `destructive` | Update user in Microsoft Entra ID using the documented API. |

## Auth

Auth: OAuth 2.0, Managed OAuth (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

Handles 2 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/microsoftentraid

## License

Apache-2.0
