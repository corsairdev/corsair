# @corsair-dev/airbyte

Manage Airbyte workspaces, connector definitions, sources, destinations, connections, regions and permissions. Trigger and cancel jobs.

Install with `pnpm add corsair @corsair-dev/airbyte zod`.

Create an application under Settings, Applications. Save its client ID and secret. Use https://api.airbyte.com/v1 for Cloud or your Airbyte 2.0 or later API root ending in /api/public/v1.

```ts
import { createCorsair } from 'corsair/core';
import { airbyte } from '@corsair-dev/airbyte';

const app = createCorsair({
  plugins: [airbyte({
    key: process.env.AIRBYTE_API_KEY,
    clientId: process.env.AIRBYTE_CLIENT_ID,
    baseUrl: process.env.AIRBYTE_BASE_URL,
  })],
});
const result = await app.airbyte.api.workspaces.list({"limit": 1, "offset": 0});
```

Use HTTPS or loopback HTTP. The plugin exchanges client credentials for a short-lived access token. Use limit and offset for pagination. Find a connection ID before calling jobs.create. A sync may incur charges. A reset can clear destination data. Check jobs.list before retrying. Connector settings are write-only. Updates, deletions and job starts can change or remove destination data. Operations with a separate approval path reject the sensitive settings in the basic call. See each operation description for the matching action.

[API reference](https://reference.airbyte.com/reference/getting-started)

| Operation | Risk | Purpose |
| --- | --- | --- |
| `workspaces.list` | read | List workspaces. |
| `jobs.list` | read | List Jobs by sync type. |
| `jobs.get` | read | Get Job status and details. |
| `regions.list` | read | List regions. |
| `regions.get` | read | Get a region. |
| `dataplanes.list` | read | List dataplanes. |
| `dataplanes.get` | read | Get a dataplane. |
| `connectorDefinitions.list` | read | List connector definitions. |
| `sources.list` | read | List sources. |
| `sources.get` | read | Read the connector and its settings. Airbyte masks secrets. The plugin also removes known credential fields from configuration. |
| `destinations.list` | read | List destinations. |
| `destinations.get` | read | Read the connector and its settings. Airbyte masks secrets. The plugin also removes known credential fields from configuration. |
| `connections.list` | read | List connections. |
| `connections.get` | read | Get Connection details. |
| `workspaces.get` | read | Get Workspace details. |
| `permissions.get` | read | Get Permission details. |
| `permissions.list` | read | List Permissions by user id. |
| `organizations.listForUser` | read | Lists users organizations. |
| `users.listWithinAnOrganization` | read | Organization Admin user can list all users within the same organization. |
| `groups.list` | read | List all groups within the specified organization. |
| `groups.get` | read | Get a specific group by ID. |
| `groups.listMembers` | read | Get all members of a specific group. |
| `groups.listPermissions` | read | Get all permissions assigned to a group. |
| `tags.list` | read | Lists all tags. |
| `tags.get` | read | Get a tag. |
| `jobs.create` | destructive | Start a sync, reset, refresh or clear job. Reset and clear can remove destination data. |
| `jobs.cancel` | destructive | Cancel a running Job. |
| `regions.create` | destructive | Create a region. |
| `regions.update` | write | Update a region. Use regions.changeAvailability for enabled. |
| `regions.delete` | destructive | Delete a region. |
| `dataplanes.update` | destructive | Update a dataplane. |
| `dataplanes.delete` | destructive | Delete a dataplane. |
| `workspaces.listDeclarativeSourceDefinitions` | read | List declarative source definitions. |
| `workspaces.createDeclarativeSourceDefinition` | destructive | Create a declarative source definition. |
| `workspaces.getDeclarativeSourceDefinition` | read | Get declarative source definition details. |
| `workspaces.updateDeclarativeSourceDefinition` | destructive | Update declarative source definition details. |
| `workspaces.deleteDeclarativeSourceDefinition` | destructive | Delete a declarative source definition. |
| `workspaces.listSourceDefinitions` | read | List source definitions. |
| `workspaces.createSourceDefinition` | destructive | Create a source definition. |
| `workspaces.getSourceDefinition` | read | Get source definition details. |
| `workspaces.updateSourceDefinition` | destructive | Update source definition details. |
| `workspaces.deleteSourceDefinition` | destructive | Delete a source definition. |
| `workspaces.listDestinationDefinitions` | read | List destination definitions. |
| `workspaces.createDestinationDefinition` | destructive | Create a destination definition. |
| `workspaces.getDestinationDefinition` | read | Get destination definition details. |
| `workspaces.updateDestinationDefinition` | destructive | Update destination definition details. |
| `workspaces.deleteDestinationDefinition` | destructive | Delete a destination definition. |
| `sources.create` | write | Creates a source given a name, workspace id, and a json blob containing the configuration for the source. |
| `sources.update` | destructive | Update the connector. Supply complete configuration separately when replacing settings, since reads omit credential fields. |
| `sources.delete` | destructive | Delete a Source. |
| `destinations.create` | write | Creates a destination given a name, workspace id, and a json blob containing the configuration for the source. |
| `destinations.delete` | destructive | Delete a Destination. |
| `destinations.update` | destructive | Update the connector. Supply complete configuration separately when replacing settings, since reads omit credential fields. |
| `connections.create` | destructive | Create a connection. |
| `connections.update` | destructive | Update Connection details. |
| `connections.delete` | destructive | Delete a Connection. |
| `streams.getProperties` | read | Get stream properties. |
| `workspaces.create` | write | Create a workspace. Use workspaces.createWithNotifications for notifications. |
| `workspaces.update` | destructive | Update a workspace. |
| `workspaces.delete` | destructive | Delete a Workspace. |
| `workspaces.createOrUpdateWorkspaceOAuthCredentials` | destructive | Create/update a set of OAuth credentials to override the Airbyte-provided OAuth credentials used for source/destination OAuth. |
| `workspaces.deleteOAuthCredentials` | destructive | Delete a set of OAuth credentials that overrides the Airbyte-provided OAuth credentials used for source/destination OAuth. |
| `permissions.update` | destructive | Update a permission. |
| `permissions.delete` | destructive | Delete a Permission. |
| `permissions.create` | destructive | Create a permission. |
| `organizations.createOrUpdateOrganizationOAuthCredentials` | destructive | Create/update a set of OAuth credentials to override the Airbyte-provided OAuth credentials used for source/destination OAuth. |
| `organizations.deleteOAuthCredentials` | destructive | Delete a set of OAuth credentials that overrides the Airbyte-provided OAuth credentials used for source/destination OAuth. |
| `groups.create` | write | Create a new group within an organization. |
| `groups.update` | destructive | Update an existing group. |
| `groups.delete` | destructive | Delete a group and remove all associated memberships. |
| `groups.addMember` | destructive | Add a user to a group. |
| `groups.removeMember` | destructive | Remove a user from a group. |
| `groups.createPermission` | destructive | Assign a permission to a group. Supply exactly one scope, either workspaceId or organizationId. |
| `groups.deletePermission` | destructive | Remove a permission from a group. |
| `tags.create` | write | Create a tag. |
| `tags.delete` | destructive | Delete a tag. |
| `tags.update` | write | Update a tag. |
| `embedded.listOrganizationsByUser` | read | List organizations that a user has access to that have embedded enabled. |
| `regions.changeAvailability` | destructive | Update a region. Can change enabled. |
| `workspaces.createWithNotifications` | destructive | Create a workspace. Can change notifications. |
