# @corsair-dev/controld

Inspect and manage Control D DNS profiles, filters, restrictions, blocking rules, and endpoints.

## Install

```bash
pnpm add @corsair-dev/controld
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `controld.api.account.get` | `read` | Read status and settings for the Control D account associated with the access token. |
| `analytics.listLevels` | `controld.api.analytics.listLevels` | `read` | List the available DNS analytics collection levels. |
| `analytics.listRegions` | `controld.api.analytics.listRegions` | `read` | List regions available for storing aggregate and detailed analytics. |
| `endpoints.create` | `controld.api.endpoints.create` | `destructive` | Provision a DNS endpoint using a selected profile. This may consume an endpoint allocation. |
| `endpoints.delete` | `controld.api.endpoints.delete` | `destructive` | Delete a resolver endpoint. Devices still using it can lose DNS resolution. |
| `endpoints.list` | `controld.api.endpoints.list` | `read` | List managed DNS endpoints and the profiles they enforce. Resolver and provisioning URLs are excluded. |
| `endpoints.listTypes` | `controld.api.endpoints.listTypes` | `read` | List endpoint types and the identifiers to use when creating an endpoint. |
| `endpoints.update` | `controld.api.endpoints.update` | `destructive` | Update an endpoint’s name, description, profile assignment, or analytics level. These changes can affect DNS policy and privacy. |
| `filters.listExternal` | `controld.api.filters.listExternal` | `read` | List external filters and their current state on the selected profile. |
| `filters.listNative` | `controld.api.filters.listNative` | `read` | List native filters and their current state on the selected profile. |
| `filters.set` | `controld.api.filters.set` | `destructive` | Enable or disable one native or external filter. Use the filter identifier returned by the corresponding list call. |
| `filters.setBatch` | `controld.api.filters.setBatch` | `destructive` | Set enabled state for multiple profile filters in one request. Changes apply to every endpoint enforcing the profile. |
| `folders.list` | `controld.api.folders.list` | `read` | List rule folders, their actions and rule counts for the selected profile. |
| `internalDomains.list` | `controld.api.internalDomains.list` | `read` | Read the local, inherited and effective internal domain configuration for an organization. |
| `organizations.get` | `controld.api.organizations.get` | `read` | Read organization metadata using an organization account token. |
| `organizations.listChildren` | `controld.api.organizations.listChildren` | `read` | List sub-organizations accessible from the parent organization. |
| `profiles.create` | `controld.api.profiles.create` | `destructive` | Create a blank DNS profile or clone an existing profile within the selected organization. |
| `profiles.delete` | `controld.api.profiles.delete` | `destructive` | Permanently remove a DNS profile. This can affect devices configured to enforce the profile. |
| `profiles.getDefaultRule` | `controld.api.profiles.getDefaultRule` | `read` | Read the default DNS action applied when no more specific rule matches. |
| `profiles.list` | `controld.api.profiles.list` | `read` | List configured profiles and their primary keys for the account or selected sub-organization. |
| `profiles.listOptions` | `controld.api.profiles.listOptions` | `read` | List supported profile options and their documented settings. |
| `profiles.rename` | `controld.api.profiles.rename` | `destructive` | Rename an existing profile without changing its DNS policy. |
| `restrictions.disable` | `controld.api.restrictions.disable` | `destructive` | Turn off a specified profile restriction. Disabling a restriction changes DNS behavior on associated endpoints. |
| `restrictions.listAvailable` | `controld.api.restrictions.listAvailable` | `read` | List available restrictions, with IDs and display descriptions, that can be configured on profiles. |
| `restrictions.listEnabled` | `controld.api.restrictions.listEnabled` | `read` | List enabled restriction identifiers for the given profile. |
| `restrictions.set` | `controld.api.restrictions.set` | `destructive` | Enable or disable one restriction on a profile. This can change DNS behavior for all endpoints enforcing it. |
| `rules.createBlock` | `controld.api.rules.createBlock` | `destructive` | Add enabled blocking rules for specific hostnames on a profile. Devices enforcing the profile can lose DNS access to the matching names. |
| `rules.delete` | `controld.api.rules.delete` | `destructive` | Delete the explicit rule for the hostname from the profile. This can expose an underlying rule with a different action. |
| `rules.list` | `controld.api.rules.list` | `read` | List explicit rules in a selected folder. Omit the folder identifier or pass zero for the root folder. |
| `services.listCategories` | `controld.api.services.listCategories` | `read` | List the categories used to group Control D’s predefined services. |
| `services.listCategory` | `controld.api.services.listCategory` | `read` | List predefined services in the given category. |
| `services.listProfile` | `controld.api.services.listProfile` | `read` | List the service rules configured for the selected profile. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/controld

## License

Apache-2.0
