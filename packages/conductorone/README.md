# @corsair-dev/conductorone

Browse C1 applications, entitlements and identities, and manage manual application inventory.

## Install

```bash
pnpm add @corsair-dev/conductorone
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `apps.create` | `conductorone.api.apps.create` | `destructive` | Create a new manual app without a connector. |
| `apps.delete` | `conductorone.api.apps.delete` | `destructive` | Delete an app. Empty response body. Status code indicates success. |
| `apps.get` | `conductorone.api.apps.get` | `read` | Get an app by ID. The GetAppResponse message contains the details of the requested app in the app field. |
| `apps.list` | `conductorone.api.apps.list` | `read` | List all apps. The ListAppsResponse message contains a list of results and a nextPageToken if applicable. |
| `apps.search` | `conductorone.api.apps.search` | `read` | Search apps based on filters specified in the request body. |
| `apps.update` | `conductorone.api.apps.update` | `destructive` | Update an existing app. Returns NOT_FOUND if the app has been deleted. |
| `appUsers.list` | `conductorone.api.appUsers.list` | `read` | List app user accounts within a specific app, with pagination support. |
| `appUsers.listAppUsersForUser` | `conductorone.api.appUsers.listAppUsersForUser` | `read` | List app user accounts within a specific app that are correlated to a given C1 user. |
| `appUsers.search` | `conductorone.api.appUsers.search` | `read` | Search app users based on filters specified in the request body. |
| `appUsers.update` | `conductorone.api.appUsers.update` | `destructive` | Update an app user by ID. Only the fields specified in the update mask are updated. Currently, only the appUserType, and identityUserId fields can be updated. |
| `catalogs.create` | `conductorone.api.catalogs.create` | `destructive` | Creates a new request catalog. |
| `catalogs.delete` | `conductorone.api.catalogs.delete` | `destructive` | Delete a catalog. Empty response with a status code indicating success. |
| `catalogs.get` | `conductorone.api.catalogs.get` | `read` | Get a catalog. The request catalog management service get response returns a request catalog view with the expanded items in the expanded array indicated by the expand mask in the request. |
| `catalogs.list` | `conductorone.api.catalogs.list` | `read` | Get a list of request catalogs. |
| `catalogs.listAllEntitlementIdsPerApp` | `conductorone.api.catalogs.listAllEntitlementIdsPerApp` | `read` | List all requestable entitlement IDs in a catalog without pagination. |
| `catalogs.listEntitlementsForAccess` | `conductorone.api.catalogs.listEntitlementsForAccess` | `read` | List visibility bindings (access entitlements) for a catalog. |
| `catalogs.listEntitlementsPerCatalog` | `conductorone.api.catalogs.listEntitlementsPerCatalog` | `read` | List entitlements in a catalog that are requestable. |
| `catalogs.searchEntitlements` | `conductorone.api.catalogs.searchEntitlements` | `read` | Search entitlements available to the signed-in user through access profiles, ordered by application ID and entitlement ID. Results are paginated; continue with next_page_token even when a page is short or empty. Set expand_mask to only the related objects you need. |
| `catalogs.update` | `conductorone.api.catalogs.update` | `destructive` | Update a catalog. The request catalog management service get response returns a request catalog view with the expanded items in the expanded array indicated by the expand mask in the request. |
| `entitlements.create` | `conductorone.api.entitlements.create` | `destructive` | Create a new app entitlement for an app. This is used to define a custom permission, group, or role within the app. |
| `entitlements.delete` | `conductorone.api.entitlements.delete` | `destructive` | Delete an app entitlement by ID. Returns 404 Not Found when the app has no entitlement with that ID. Deleting an entitlement that is already deleted succeeds and changes nothing. |
| `entitlements.get` | `conductorone.api.entitlements.get` | `read` | Get an app entitlement by ID. |
| `entitlements.list` | `conductorone.api.entitlements.list` | `read` | List app entitlements associated with an app. Query parameters are accepted in snake_case (page_size, page_token, app_user_id) and, as a compatibility shim, their camelCase equivalents (pageSize, pageToken, appUserId). |
| `entitlements.listForAppResource` | `conductorone.api.entitlements.listForAppResource` | `read` | List app entitlements associated with an app resource. |
| `entitlements.listForAppUser` | `conductorone.api.entitlements.listForAppUser` | `read` | List app entitlements associated with an app user. |
| `entitlements.search` | `conductorone.api.entitlements.search` | `read` | Search app entitlements based on filters specified in the request body. Each AppEntitlementView row is large — request a small page_size (≤10) and set expand_mask to only the paths you need; broad expansion inlines whole related objects and bloats the response. |
| `entitlements.searchAppEntitlementsForAppUser` | `conductorone.api.entitlements.searchAppEntitlementsForAppUser` | `read` | Search for app entitlements associated with a specific app user, with optional resource type trait filtering. Each AppEntitlementView row is large — request a small page_size (≤10) and set expand_mask to only the paths you need; broad expansion inlines whole related objects and bloats the response. |
| `entitlements.searchGrants` | `conductorone.api.entitlements.searchGrants` | `read` | Search grants (user-to-entitlement bindings) across apps, with filters for app, user, resource type, and entitlement. Rows are heavy (each binding carries a full entitlement + user view) — request a small page_size (≤10) and set expand_mask to only the paths you need; broad expansion inlines whole related objects and bloats the response. |
| `entitlements.update` | `conductorone.api.entitlements.update` | `destructive` | Update an app entitlement by ID. Returns NOT_FOUND if the entitlement has been deleted. |
| `resources.create` | `conductorone.api.resources.create` | `destructive` | Create a manually managed app resource tracked directly by ConductorOne under an existing resource type. |
| `resources.delete` | `conductorone.api.resources.delete` | `destructive` | Delete a manually managed app resource and its associated entitlements from an app. |
| `resources.get` | `conductorone.api.resources.get` | `read` | Retrieve a single app resource by its app, resource type, and resource ID. |
| `resources.list` | `conductorone.api.resources.list` | `read` | List app resources for a given app and optionally filter by resource type. |
| `resources.search` | `conductorone.api.resources.search` | `read` | Search app resources based on filters specified in the request body. |
| `resources.update` | `conductorone.api.resources.update` | `destructive` | Update an app resource's fields. Only the fields specified in the update mask are modified. |
| `resourceTypes.create` | `conductorone.api.resourceTypes.create` | `destructive` | Create a manually managed resource type that classifies resources within an app. |
| `resourceTypes.delete` | `conductorone.api.resourceTypes.delete` | `destructive` | Delete a manually managed resource type and all its associated resources from an app. |
| `resourceTypes.get` | `conductorone.api.resourceTypes.get` | `read` | Get an app resource type. |
| `resourceTypes.list` | `conductorone.api.resourceTypes.list` | `read` | List app resource types. |
| `resourceTypes.update` | `conductorone.api.resourceTypes.update` | `destructive` | Update a manually managed resource type's fields. Only the fields specified in the update mask are modified. |
| `systemLogs.list` | `conductorone.api.systemLogs.list` | `read` | ListEvents pulls Events from the ConductorOne system. This endpoint should be used to synchronize the system log events to external systems. Events are ordered by event ID and may be replayed; consumers should deduplicate by event ID. Events that arrive after the visibility horizon and behind a saved cursor can be missed. To synchronize events, send each next_page_token as page_token until next_page_token is empty. When polling_checkpoint is present, save the latest value after processing the response and send it as page_token on the next poll. The checkpoint may be returned even when the list is empty. For ongoing polling, omit until and until_event_uid; a checkpoint from a bounded traversal retains its original bounds. Checkpoint availability depends on the system log reader enabled for the tenant; clients should continue to support responses without a checkpoint. |
| `tasks.get` | `conductorone.api.tasks.get` | `read` | Get a task by ID The TaskServiceGetResponse returns a task view which has a task including JSONPATHs to the expanded items in the expanded array. |
| `tasks.listAudits` | `conductorone.api.tasks.listAudits` | `read` | List audit trail events for a task. |
| `tasks.search` | `conductorone.api.tasks.search` | `read` | Search tasks based on filters specified in the request body. Each TaskView row is large — request a small page_size (≤10) and set expand_mask to only the paths you need; broad expansion inlines whole related objects (app, entitlement, user, policy) and bloats the response. |
| `users.get` | `conductorone.api.users.get` | `read` | Get a user by ID. The UserServiceGetResponse returns a user view which has a user including JSONPATHs to the expanded items in the expanded array. |
| `users.getUserProfileTypes` | `conductorone.api.users.getUserProfileTypes` | `read` | Retrieve the profile types associated with a user across their connected apps. |
| `users.list` | `conductorone.api.users.list` | `read` | List users. The UserServiceListResponse message contains a list of results and a nextPageToken if applicable. |
| `users.search` | `conductorone.api.users.search` | `read` | Search users based on filters specified in the request body. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/conductorone

## License

Apache-2.0
