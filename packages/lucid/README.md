# @corsair-dev/lucid

Manage Lucid documents, folders, diagrams, users, and data sources.

## Install

```bash
pnpm add @corsair-dev/lucid
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accounts.me.get` | `lucid.api.accounts.me.get` | `read` | Get Account Information. |
| `accounts.meClassifications.list` | `lucid.api.accounts.meClassifications.list` | `read` | Get Classifications. |
| `accounts.meDocuments.get` | `lucid.api.accounts.meDocuments.get` | `read` | Get/Export Document. |
| `accounts.meDocuments.search` | `lucid.api.accounts.meDocuments.search` | `read` | Search Account Documents. |
| `accounts.meDocuments.update` | `lucid.api.accounts.meDocuments.update` | `write` | Admin Update Document. |
| `accounts.meLegalHoldDocuments.list` | `lucid.api.accounts.meLegalHoldDocuments.list` | `read` | Get Legal Hold Documents. |
| `accounts.meLegalHolds.create` | `lucid.api.accounts.meLegalHolds.create` | `destructive` | Create Legal Hold (POST /accounts/me/legalHolds). |
| `accounts.meLegalHolds.list` | `lucid.api.accounts.meLegalHolds.list` | `read` | Get Legal Holds (GET /accounts/me/legalHolds). |
| `accounts.meLegalHolds.update` | `lucid.api.accounts.meLegalHolds.update` | `destructive` | Edit Legal Hold (PATCH /accounts/me/legalHolds/{legalHoldId}). |
| `accounts.meLegalHoldsRelease.create` | `lucid.api.accounts.meLegalHoldsRelease.create` | `destructive` | Release Legal Hold (POST /accounts/me/legalHolds/{legalHoldId}/release). |
| `accounts.meLegalHoldsUsers.add` | `lucid.api.accounts.meLegalHoldsUsers.add` | `destructive` | Add Legal Hold Users. |
| `accounts.meLegalHoldsUsers.list` | `lucid.api.accounts.meLegalHoldsUsers.list` | `read` | Get Legal Hold Users. |
| `accounts.meLegalHoldsUsers.remove` | `lucid.api.accounts.meLegalHoldsUsers.remove` | `destructive` | Remove Legal Hold Users. |
| `accounts.meStatuses.list` | `lucid.api.accounts.meStatuses.list` | `read` | Get Statuses (GET /accounts/me/statuses). |
| `auditLogs.get` | `lucid.api.auditLogs.get` | `read` | Get Audit Logs (GET /auditLogs). |
| `auditLogs.query.create` | `lucid.api.auditLogs.query.create` | `read` | Query Audit Logs (POST /auditLogs/query). |
| `credentials.aws.create` | `lucid.api.credentials.aws.create` | `write` | Create AWS Credential. |
| `credentials.aws.update` | `lucid.api.credentials.aws.update` | `write` | Update AWS Credential. |
| `credentials.awsExternalId.get` | `lucid.api.credentials.awsExternalId.get` | `read` | Get AWS External ID. |
| `credentials.azure.create` | `lucid.api.credentials.azure.create` | `write` | Create Azure Credential. |
| `credentials.azure.update` | `lucid.api.credentials.azure.update` | `write` | Update Azure Credential. |
| `credentials.delete` | `lucid.api.credentials.delete` | `destructive` | Delete Credential (DELETE /credentials/{credentialId}). |
| `credentials.get` | `lucid.api.credentials.get` | `read` | Get Credential (GET /credentials/{credentialId}). |
| `credentials.googleCloud.create` | `lucid.api.credentials.googleCloud.create` | `write` | Create Google Cloud Credential. |
| `credentials.googleCloud.update` | `lucid.api.credentials.googleCloud.update` | `write` | Update Google Cloud Credential. |
| `credentials.list` | `lucid.api.credentials.list` | `read` | List Credentials (GET /credentials). |
| `dataSources.aws.createByAwsDataSourceId` | `lucid.api.dataSources.aws.createByAwsDataSourceId` | `write` | Update AWS Data Source. |
| `dataSources.aws.createResource` | `lucid.api.dataSources.aws.createResource` | `write` | Create AWS Data Source. |
| `dataSources.aws.update` | `lucid.api.dataSources.aws.update` | `write` | Edit AWS Data Source. |
| `dataSources.awsRegions.list` | `lucid.api.dataSources.awsRegions.list` | `read` | Get Supported AWS Regions. |
| `dataSources.awsResources.list` | `lucid.api.dataSources.awsResources.list` | `read` | Get Fully Supported AWS Resources. |
| `dataSources.awsStatus.getByJobReferenceId` | `lucid.api.dataSources.awsStatus.getByJobReferenceId` | `read` | Get "Create AWS Data Source" Job Status. |
| `dataSources.awsStatus.getForSource` | `lucid.api.dataSources.awsStatus.getForSource` | `read` | Get "Update AWS Data Source" Job Status. |
| `dataSources.awsUpload.create` | `lucid.api.dataSources.awsUpload.create` | `write` | Update AWS Data Source from File. |
| `dataSources.azure.createByAzureDataSourceId` | `lucid.api.dataSources.azure.createByAzureDataSourceId` | `write` | Update Azure Data Source. |
| `dataSources.azure.createResource` | `lucid.api.dataSources.azure.createResource` | `write` | Create Azure Data Source. |
| `dataSources.azure.update` | `lucid.api.dataSources.azure.update` | `write` | Edit Azure Data Source. |
| `dataSources.azureResources.list` | `lucid.api.dataSources.azureResources.list` | `read` | Get Fully Supported Azure Resources. |
| `dataSources.azureStatus.getByJobReferenceId` | `lucid.api.dataSources.azureStatus.getByJobReferenceId` | `read` | Get "Create Azure Data Source" Job Status. |
| `dataSources.azureStatus.getForSource` | `lucid.api.dataSources.azureStatus.getForSource` | `read` | Get "Update Azure Data Source" Job Status. |
| `dataSources.azureUpload.create` | `lucid.api.dataSources.azureUpload.create` | `write` | Update Azure Data Source from File. |
| `dataSources.delete` | `lucid.api.dataSources.delete` | `destructive` | Delete Data Source (DELETE /dataSources/{dataSourceId}). |
| `dataSources.get` | `lucid.api.dataSources.get` | `read` | Get Data Source (GET /dataSources/{dataSourceId}). |
| `dataSources.googleCloud.createByGoogleCloudDataSourceId` | `lucid.api.dataSources.googleCloud.createByGoogleCloudDataSourceId` | `write` | Update Google Cloud Data Source. |
| `dataSources.googleCloud.createResource` | `lucid.api.dataSources.googleCloud.createResource` | `write` | Create Google Cloud Data Source. |
| `dataSources.googleCloud.update` | `lucid.api.dataSources.googleCloud.update` | `write` | Edit Google Cloud Data Source. |
| `dataSources.googleCloudResources.list` | `lucid.api.dataSources.googleCloudResources.list` | `read` | Get Fully Supported Google Cloud Resources. |
| `dataSources.googleCloudStatus.getByJobReferenceId` | `lucid.api.dataSources.googleCloudStatus.getByJobReferenceId` | `read` | Get "Create Google Cloud Data Source" Job Status. |
| `dataSources.googleCloudStatus.getForSource` | `lucid.api.dataSources.googleCloudStatus.getForSource` | `read` | Get "Update Google Cloud Data Source" Job Status. |
| `dataSources.googleCloudUpload.create` | `lucid.api.dataSources.googleCloudUpload.create` | `write` | Update Google Cloud Data Source from File. |
| `dataSources.list` | `lucid.api.dataSources.list` | `read` | List Data Sources (GET /dataSources). |
| `describeLink.create` | `lucid.api.describeLink.create` | `write` | Describe Link (POST /describeLink). |
| `documents.cloudAws.create` | `lucid.api.documents.cloudAws.create` | `write` | Create Model from AWS Data Source. |
| `documents.cloudAwsStatus.get` | `lucid.api.documents.cloudAwsStatus.get` | `read` | Get "Create Model from AWS Data Source" Job Status. |
| `documents.cloudAwsSync.create` | `lucid.api.documents.cloudAwsSync.create` | `write` | Sync Model with AWS Data Source. |
| `documents.cloudAwsSyncStatus.get` | `lucid.api.documents.cloudAwsSyncStatus.get` | `read` | Get "Sync Model with AWS Data Source" Job Status. |
| `documents.cloudAwsViewTemplates.list` | `lucid.api.documents.cloudAwsViewTemplates.list` | `read` | Get Supported AWS View Templates. |
| `documents.cloudAzure.create` | `lucid.api.documents.cloudAzure.create` | `write` | Create Model from Azure Data Source. |
| `documents.cloudAzureStatus.get` | `lucid.api.documents.cloudAzureStatus.get` | `read` | Get "Create Model from Azure Data Source" Job Status. |
| `documents.cloudAzureSync.create` | `lucid.api.documents.cloudAzureSync.create` | `write` | Sync Model with Azure Data Source. |
| `documents.cloudAzureSyncStatus.get` | `lucid.api.documents.cloudAzureSyncStatus.get` | `read` | Get "Sync Model with Azure Data Source" Job Status. |
| `documents.cloudAzureViewTemplates.list` | `lucid.api.documents.cloudAzureViewTemplates.list` | `read` | Get Supported Azure View Templates. |
| `documents.cloudGoogleCloud.create` | `lucid.api.documents.cloudGoogleCloud.create` | `write` | Create Model from Google Cloud Data Source. |
| `documents.cloudGoogleCloudStatus.get` | `lucid.api.documents.cloudGoogleCloudStatus.get` | `read` | Get "Create Model from Google Cloud Data Source" Job Status. |
| `documents.cloudGoogleCloudSync.create` | `lucid.api.documents.cloudGoogleCloudSync.create` | `write` | Sync Model with Google Cloud Data Source. |
| `documents.cloudGoogleCloudSyncStatus.get` | `lucid.api.documents.cloudGoogleCloudSyncStatus.get` | `read` | Get "Sync Model with Google Cloud Data Source" Job Status. |
| `documents.cloudGoogleCloudViewTemplates.list` | `lucid.api.documents.cloudGoogleCloudViewTemplates.list` | `read` | Get Supported Google Cloud View Templates. |
| `documents.copy.create` | `lucid.api.documents.copy.create` | `write` | Copy Document (POST /documents/copy). |
| `documents.create.create` | `lucid.api.documents.create.create` | `write` | Create from Standard Import File. |
| `documents.createResource` | `lucid.api.documents.createResource` | `write` | Create from JSON (POST /documents). |
| `documents.exportJobs.create` | `lucid.api.documents.exportJobs.create` | `write` | Export Document Asynchronously. |
| `documents.exportJobs.get` | `lucid.api.documents.exportJobs.get` | `read` | Get Document Export Job Status. |
| `documents.get` | `lucid.api.documents.get` | `read` | Get/Export Document. |
| `documents.images.get` | `lucid.api.documents.images.get` | `read` | Get Document Image (GET /documents/{documentId}/images/{imageId}). |
| `documents.import` | `lucid.api.documents.import` | `write` | Create from External File. |
| `documents.importJobs.create` | `lucid.api.documents.importJobs.create` | `write` | Create Asynchronously. |
| `documents.importJobs.get` | `lucid.api.documents.importJobs.get` | `read` | Get Document Creation Job Status. |
| `documents.mermaidDiagrams.createByDocumentId` | `lucid.api.documents.mermaidDiagrams.createByDocumentId` | `write` | Create Mermaid Diagram. |
| `documents.mermaidDiagrams.createResource` | `lucid.api.documents.mermaidDiagrams.createResource` | `write` | Create Mermaid Diagram in New Document. |
| `documents.mermaidDiagrams.get` | `lucid.api.documents.mermaidDiagrams.get` | `read` | Get Mermaid Diagram. |
| `documents.mermaidDiagrams.list` | `lucid.api.documents.mermaidDiagrams.list` | `read` | List Mermaid Diagrams. |
| `documents.mermaidDiagrams.update` | `lucid.api.documents.mermaidDiagrams.update` | `write` | Update Mermaid Diagram. |
| `documents.replaceContent.create` | `lucid.api.documents.replaceContent.create` | `write` | Replace Document Content. |
| `documents.requestAccess.create` | `lucid.api.documents.requestAccess.create` | `write` | Request Document Access. |
| `documents.search` | `lucid.api.documents.search` | `read` | Search Documents (POST /documents/search). |
| `documents.sharesTeams.delete` | `lucid.api.documents.sharesTeams.delete` | `destructive` | Delete Document Team Collaborator. |
| `documents.sharesTeams.get` | `lucid.api.documents.sharesTeams.get` | `read` | Get Document Team Collaborator. |
| `documents.sharesTeams.replace` | `lucid.api.documents.sharesTeams.replace` | `destructive` | Create/Update Document Team Collaborator. |
| `documents.sharesUsers.delete` | `lucid.api.documents.sharesUsers.delete` | `destructive` | Delete Document User Collaborator. |
| `documents.sharesUsers.get` | `lucid.api.documents.sharesUsers.get` | `read` | Get Document User Collaborator. |
| `documents.sharesUsers.list` | `lucid.api.documents.sharesUsers.list` | `read` | List Document User Collaborators. |
| `documents.sharesUsers.replace` | `lucid.api.documents.sharesUsers.replace` | `destructive` | Create/Update Document User Collaborator. |
| `documents.threads.create` | `lucid.api.documents.threads.create` | `write` | Post Document Thread. |
| `documents.threads.list` | `lucid.api.documents.threads.list` | `read` | List Document Threads. |
| `documents.threadsComments.create` | `lucid.api.documents.threadsComments.create` | `write` | Post Thread Comment. |
| `documents.threadsComments.list` | `lucid.api.documents.threadsComments.list` | `read` | List Thread Comments. |
| `documents.trash` | `lucid.api.documents.trash` | `destructive` | Trash Document (POST /documents/{id}/trash). |
| `documents.update` | `lucid.api.documents.update` | `write` | Update Document (PATCH /documents/{id}). |
| `feedback.create` | `lucid.api.feedback.create` | `destructive` | Submit Feedback (POST /feedback). |
| `folders.contents.list` | `lucid.api.folders.contents.list` | `read` | List Folder Contents. |
| `folders.create` | `lucid.api.folders.create` | `write` | Create Folder (POST /folders). |
| `folders.get` | `lucid.api.folders.get` | `read` | Get Folder (GET /folders/{id}). |
| `folders.restore` | `lucid.api.folders.restore` | `destructive` | Restore Folder (POST /folders/{id}/restore). |
| `folders.rootContents.list` | `lucid.api.folders.rootContents.list` | `read` | List Root Folder Contents. |
| `folders.search` | `lucid.api.folders.search` | `read` | Search Folders (POST /folders/search). |
| `folders.sharesGroups.delete` | `lucid.api.folders.sharesGroups.delete` | `destructive` | Delete Folder Group Collaborator. |
| `folders.sharesGroups.get` | `lucid.api.folders.sharesGroups.get` | `read` | Get Folder Group Collaborator. |
| `folders.sharesGroups.list` | `lucid.api.folders.sharesGroups.list` | `read` | List Folder Group Collaborators. |
| `folders.sharesGroups.replace` | `lucid.api.folders.sharesGroups.replace` | `destructive` | Create/Update Folder Group Collaborator. |
| `folders.sharesTeams.delete` | `lucid.api.folders.sharesTeams.delete` | `destructive` | Delete Folder Team Collaborator. |
| `folders.sharesTeams.get` | `lucid.api.folders.sharesTeams.get` | `read` | Get Folder Team Collaborator. |
| `folders.sharesTeams.replace` | `lucid.api.folders.sharesTeams.replace` | `destructive` | Create/Update Folder Team Collaborator. |
| `folders.sharesUsers.delete` | `lucid.api.folders.sharesUsers.delete` | `destructive` | Delete Folder User Collaborator. |
| `folders.sharesUsers.get` | `lucid.api.folders.sharesUsers.get` | `read` | Get Folder User Collaborator. |
| `folders.sharesUsers.list` | `lucid.api.folders.sharesUsers.list` | `read` | List Folder User Collaborators. |
| `folders.sharesUsers.replace` | `lucid.api.folders.sharesUsers.replace` | `destructive` | Create/Update Folder User Collaborator. |
| `folders.trash` | `lucid.api.folders.trash` | `destructive` | Trash Folder (POST /folders/{id}/trash). |
| `folders.update` | `lucid.api.folders.update` | `write` | Update Folder (PATCH /folders/{id}). |
| `repositories.create` | `lucid.api.repositories.create` | `write` | Create Repository (POST /repositories). |
| `repositories.get` | `lucid.api.repositories.get` | `read` | Get Repository (GET /repositories/{repositoryId}). |
| `repositories.groups.add` | `lucid.api.repositories.groups.add` | `write` | Add Groups as Members on Repository. |
| `repositories.groups.list` | `lucid.api.repositories.groups.list` | `read` | List Repository Groups. |
| `repositories.groups.remove` | `lucid.api.repositories.groups.remove` | `destructive` | Remove Groups from Repository. |
| `repositories.list` | `lucid.api.repositories.list` | `read` | List Repositories (GET /repositories). |
| `repositories.users.add` | `lucid.api.repositories.users.add` | `write` | Create or Update Repository User Roles. |
| `repositories.users.list` | `lucid.api.repositories.users.list` | `read` | List Repository User Collaborators. |
| `repositories.users.remove` | `lucid.api.repositories.users.remove` | `destructive` | Remove Users from Repository. |
| `shapeLibraries.custom.list` | `lucid.api.shapeLibraries.custom.list` | `read` | List Custom Shape Libraries. |
| `shapeLibraries.customShapes.get` | `lucid.api.shapeLibraries.customShapes.get` | `read` | Get Custom Shape (GET /shapeLibraries/custom/{libraryId}/shapes/{shapeId}). |
| `shapeLibraries.customShapes.list` | `lucid.api.shapeLibraries.customShapes.list` | `read` | List Shapes in a Custom Shape Library. |
| `shapeLibraries.installed.list` | `lucid.api.shapeLibraries.installed.list` | `read` | List Installed Shape Libraries. |
| `shapeLibraries.installedShapes.get` | `lucid.api.shapeLibraries.installedShapes.get` | `read` | Get Installed Shape. |
| `shapeLibraries.installedShapes.list` | `lucid.api.shapeLibraries.installedShapes.list` | `read` | List Shapes in an Installed Shape Library. |
| `shapeLibraries.standard.list` | `lucid.api.shapeLibraries.standard.list` | `read` | List Standard Shape Libraries. |
| `shapeLibraries.standardShapes.get` | `lucid.api.shapeLibraries.standardShapes.get` | `read` | Get Standard Shape (GET /shapeLibraries/standard/{libraryId}/shapes/{shapeClassId}). |
| `shapeLibraries.standardShapes.list` | `lucid.api.shapeLibraries.standardShapes.list` | `read` | List Shapes in a Standard Shape Library. |
| `shareLink.accept.create` | `lucid.api.shareLink.accept.create` | `destructive` | Accept Share Links (POST /shareLink/{shareLinkId}/accept). |
| `subscriptions.get` | `lucid.api.subscriptions.get` | `read` | Get Subscription (GET /subscriptions/{id}). |
| `subscriptions.licenses.list` | `lucid.api.subscriptions.licenses.list` | `read` | List Licenses for Subscription. |
| `subscriptions.list` | `lucid.api.subscriptions.list` | `read` | List Subscriptions (GET /subscriptions). |
| `teams.archive` | `lucid.api.teams.archive` | `destructive` | Archive Team (POST /teams/{teamId}/archive). |
| `teams.create` | `lucid.api.teams.create` | `write` | Create Team (POST /teams). |
| `teams.get` | `lucid.api.teams.get` | `read` | Get Team (GET /teams/{teamId}). |
| `teams.list` | `lucid.api.teams.list` | `read` | List Teams (GET /teams). |
| `teams.restore` | `lucid.api.teams.restore` | `destructive` | Restore Team (POST /teams/{teamId}/restore). |
| `teams.update` | `lucid.api.teams.update` | `write` | Update Team (PATCH /teams/{teamId}). |
| `teams.users.add` | `lucid.api.teams.users.add` | `write` | Add Users to Team (POST /teams/{teamId}/users/add). |
| `teams.users.list` | `lucid.api.teams.users.list` | `read` | List Users on Team (GET /teams/{teamId}/users). |
| `teams.users.remove` | `lucid.api.teams.users.remove` | `destructive` | Remove Users from Team. |
| `transferUserContent.create` | `lucid.api.transferUserContent.create` | `destructive` | Transfer User Content. |
| `users.get` | `lucid.api.users.get` | `read` | Get User (GET /users/{id}). |
| `users.getProfile` | `lucid.api.users.getProfile` | `read` | Get Profile (GET /users/me/profile). |
| `users.licenses.create` | `lucid.api.users.licenses.create` | `destructive` | Grant User License (POST /users/{id}/licenses). |
| `users.licenses.list` | `lucid.api.users.licenses.list` | `read` | List User Licenses (GET /users/{id}/licenses). |
| `users.list` | `lucid.api.users.list` | `read` | List Users (GET /users). |
| `users.searchByEmail` | `lucid.api.users.searchByEmail` | `read` | Search Users By Email. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/lucid

## License

Apache-2.0
