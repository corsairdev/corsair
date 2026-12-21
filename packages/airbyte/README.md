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
const result = await app.airbyte.api.workspaces.listWorkspaces({"limit": 1, "offset": 0});
```

Use HTTPS or loopback HTTP. The plugin exchanges client credentials for a short-lived access token. Use limit and offset for pagination. Find a connection ID before calling jobs.create. A sync may incur charges. A reset can clear destination data. Check jobs.listJobs before retrying. Connector settings are write-only. Updates, deletions and job starts can change or remove destination data.

[API reference](https://reference.airbyte.com/reference/getting-started)

| Operation | Risk | Purpose |
| --- | --- | --- |
| `workspaces.listWorkspaces` | read | List workspaces. |
| `jobs.listJobs` | read | List Jobs by sync type. |
| `jobs.getJob` | read | Get Job status and details. |
| `regions.listRegions` | read | List regions. |
| `regions.getRegion` | read | Get a region. |
| `dataplanes.listDataplanes` | read | List dataplanes. |
| `dataplanes.getDataplane` | read | Get a dataplane. |
| `connectorDefinitions.listConnectorDefinitions` | read | List connector definitions. |
| `sources.listSources` | read | List sources. |
| `sources.getSource` | read | Get Source details. |
| `destinations.listDestinations` | read | List destinations. |
| `destinations.getDestination` | read | Get Destination details. |
| `connections.listConnections` | read | List connections. |
| `connections.getConnection` | read | Get Connection details. |
| `workspaces.getWorkspace` | read | Get Workspace details. |
| `permissions.getPermission` | read | Get Permission details. |
| `permissions.listPermissions` | read | List Permissions by user id. |
| `organizations.listOrganizationsForUser` | read | List all organizations for a user. |
| `users.listUsersWithinAnOrganization` | read | List all users within an organization. |
| `groups.listGroups` | read | List groups. |
| `groups.getGroup` | read | Get group details. |
| `groups.listGroupMembers` | read | List group members. |
| `groups.listGroupPermissions` | read | List group permissions. |
| `tags.listTags` | read | List all tags. |
| `tags.getTag` | read | Get a tag. |
| `jobs.create` | destructive | Trigger a sync or reset job of a connection. |
| `jobs.cancel` | destructive | Cancel a running Job. |
| `regions.createRegion` | destructive | Create a region. |
| `regions.updateRegion` | destructive | Update a region. |
| `regions.deleteRegion` | destructive | Delete a region. |
| `dataplanes.updateDataplane` | destructive | Update a dataplane. |
| `dataplanes.deleteDataplane` | destructive | Delete a dataplane. |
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
| `sources.createSource` | destructive | Create a source. |
| `sources.patchSource` | destructive | Update a Source. |
| `sources.putSource` | destructive | Update a Source and fully overwrite it. |
| `sources.deleteSource` | destructive | Delete a Source. |
| `destinations.createDestination` | destructive | Create a destination. |
| `destinations.deleteDestination` | destructive | Delete a Destination. |
| `destinations.patchDestination` | destructive | Update a Destination. |
| `destinations.putDestination` | destructive | Update a Destination and fully overwrite it. |
| `connections.createConnection` | destructive | Create a connection. |
| `connections.patchConnection` | destructive | Update Connection details. |
| `connections.deleteConnection` | destructive | Delete a Connection. |
| `streams.getStreamProperties` | read | Get stream properties. |
| `workspaces.createWorkspace` | destructive | Create a workspace. |
| `workspaces.updateWorkspace` | destructive | Update a workspace. |
| `workspaces.deleteWorkspace` | destructive | Delete a Workspace. |
| `workspaces.createOrUpdateWorkspaceOAuthCredentials` | destructive | Create OAuth override credentials for a workspace and source type. |
| `workspaces.deleteWorkspaceOAuthCredentials` | destructive | Delete OAuth override credentials for a workspace and source/destination type. |
| `permissions.updatePermission` | destructive | Update a permission. |
| `permissions.deletePermission` | destructive | Delete a Permission. |
| `permissions.createPermission` | destructive | Create a permission. |
| `organizations.createOrUpdateOrganizationOAuthCredentials` | destructive | Create OAuth override credentials for an organization and source type. |
| `organizations.deleteOrganizationOAuthCredentials` | destructive | Delete OAuth override credentials for an organization and source/destination type. |
| `groups.createGroup` | destructive | Create group. |
| `groups.updateGroup` | destructive | Update group. |
| `groups.deleteGroup` | destructive | Delete group. |
| `groups.addGroupMember` | destructive | Add member to group. |
| `groups.removeGroupMember` | destructive | Remove member from group. |
| `groups.createGroupPermission` | destructive | Create group permission. |
| `groups.deleteGroupPermission` | destructive | Delete group permission. |
| `tags.createTag` | write | Create a tag. |
| `tags.deleteTag` | destructive | Delete a tag. |
| `tags.updateTag` | write | Update a tag. |
| `embedded.listEmbeddedOrganizationsByUser` | read | List organizations that a user has access to that have embedded enabled. |
