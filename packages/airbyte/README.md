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

Use HTTPS or loopback HTTP. The plugin exchanges client credentials for a short-lived access token. Use limit and offset for pagination. Find a connection ID before calling jobs.create. A sync may incur charges. A reset can clear destination data. Check jobs.list before retrying. Connector settings are write-only. Updates, deletions and job starts can change or remove destination data.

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
| `sources.get` | read | Get Source details. |
| `destinations.list` | read | List destinations. |
| `destinations.get` | read | Get Destination details. |
| `connections.list` | read | List connections. |
| `connections.get` | read | Get Connection details. |
| `workspaces.get` | read | Get Workspace details. |
| `permissions.get` | read | Get Permission details. |
| `permissions.list` | read | List Permissions by user id. |
| `organizations.listForUser` | read | List all organizations for a user. |
| `users.listWithinAnOrganization` | read | List all users within an organization. |
| `groups.list` | read | List groups. |
| `groups.get` | read | Get group details. |
| `groups.listMembers` | read | List group members. |
| `groups.listPermissions` | read | List group permissions. |
| `tags.list` | read | List all tags. |
| `tags.get` | read | Get a tag. |
| `jobs.create` | destructive | Trigger a sync or reset job of a connection. |
| `jobs.cancel` | destructive | Cancel a running Job. |
| `regions.create` | write | Create a region. |
| `regions.update` | write | Update a region. |
| `regions.delete` | destructive | Delete a region. |
| `dataplanes.update` | destructive | Update a dataplane. |
| `dataplanes.delete` | destructive | Delete a dataplane. |
| `workspaces.listDeclarativeSourceDefinitions` | read | List declarative source definitions. |
| `workspaces.createDeclarativeSourceDefinition` | write | Create a declarative source definition. |
| `workspaces.getDeclarativeSourceDefinition` | read | Get declarative source definition details. |
| `workspaces.updateDeclarativeSourceDefinition` | destructive | Update declarative source definition details. |
| `workspaces.deleteDeclarativeSourceDefinition` | destructive | Delete a declarative source definition. |
| `workspaces.listSourceDefinitions` | read | List source definitions. |
| `workspaces.createSourceDefinition` | write | Create a source definition. |
| `workspaces.getSourceDefinition` | read | Get source definition details. |
| `workspaces.updateSourceDefinition` | destructive | Update source definition details. |
| `workspaces.deleteSourceDefinition` | destructive | Delete a source definition. |
| `workspaces.listDestinationDefinitions` | read | List destination definitions. |
| `workspaces.createDestinationDefinition` | write | Create a destination definition. |
| `workspaces.getDestinationDefinition` | read | Get destination definition details. |
| `workspaces.updateDestinationDefinition` | destructive | Update destination definition details. |
| `workspaces.deleteDestinationDefinition` | destructive | Delete a destination definition. |
| `sources.create` | write | Create a source. |
| `sources.update` | destructive | Update a Source. |
| `sources.delete` | destructive | Delete a Source. |
| `destinations.create` | write | Create a destination. |
| `destinations.delete` | destructive | Delete a Destination. |
| `destinations.update` | destructive | Update a Destination. |
| `connections.create` | destructive | Create a connection. |
| `connections.update` | destructive | Update Connection details. |
| `connections.delete` | destructive | Delete a Connection. |
| `streams.getProperties` | read | Get stream properties. |
| `workspaces.create` | write | Create a workspace. |
| `workspaces.update` | destructive | Update a workspace. |
| `workspaces.delete` | destructive | Delete a Workspace. |
| `workspaces.createOrUpdateWorkspaceOAuthCredentials` | destructive | Create OAuth override credentials for a workspace and source type. |
| `workspaces.deleteOAuthCredentials` | destructive | Delete OAuth override credentials for a workspace and source/destination type. |
| `permissions.update` | destructive | Update a permission. |
| `permissions.delete` | destructive | Delete a Permission. |
| `permissions.create` | destructive | Create a permission. |
| `organizations.createOrUpdateOrganizationOAuthCredentials` | destructive | Create OAuth override credentials for an organization and source type. |
| `organizations.deleteOAuthCredentials` | destructive | Delete OAuth override credentials for an organization and source/destination type. |
| `groups.create` | destructive | Create group. |
| `groups.update` | destructive | Update group. |
| `groups.delete` | destructive | Delete group. |
| `groups.addMember` | destructive | Add member to group. |
| `groups.removeMember` | destructive | Remove member from group. |
| `groups.createPermission` | destructive | Create group permission. |
| `groups.deletePermission` | destructive | Delete group permission. |
| `tags.create` | write | Create a tag. |
| `tags.delete` | destructive | Delete a tag. |
| `tags.update` | write | Update a tag. |
| `embedded.listOrganizationsByUser` | read | List organizations that a user has access to that have embedded enabled. |
