# @corsair-dev/document360

Manage Document360 articles, categories, translations, Drive files, API references, teams and readers.

## Install

```bash
pnpm add @corsair-dev/document360
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `aPIReferences.addApiDocumentation` | `document360.api.aPIReferences.addApiDocumentation` | `destructive` | Imports the API reference spec file |
| `aPIReferences.deleteApiReference` | `document360.api.aPIReferences.deleteApiReference` | `destructive` | Deletes an API reference |
| `aPIReferences.getApiReferenceErrorAndWarningLogs` | `document360.api.aPIReferences.getApiReferenceErrorAndWarningLogs` | `read` | Gets errors and alerts of a log |
| `aPIReferences.getApiReferenceLogs` | `document360.api.aPIReferences.getApiReferenceLogs` | `read` | Gets all API reference logs |
| `aPIReferences.getJobStatus` | `document360.api.aPIReferences.getJobStatus` | `read` | Get the status of a background import or resync. |
| `aPIReferences.importApiDocumentationAsync` | `document360.api.aPIReferences.importApiDocumentationAsync` | `destructive` | Imports an API reference in the background. |
| `aPIReferences.publishArticles` | `document360.api.aPIReferences.publishArticles` | `destructive` | Publishes an API reference |
| `aPIReferences.resyncApiDocumentation` | `document360.api.aPIReferences.resyncApiDocumentation` | `destructive` | Resyncs the API reference spec file |
| `aPIReferences.resyncApiDocumentationAsync` | `document360.api.aPIReferences.resyncApiDocumentationAsync` | `destructive` | Resyncs an API reference in the background. |
| `articles.bulkCreateArticle` | `document360.api.articles.bulkCreateArticle` | `destructive` | Adds multiple articles |
| `articles.bulkDeleteArticles` | `document360.api.articles.bulkDeleteArticles` | `destructive` | Deletes multiple articles |
| `articles.bulkDeleteArticleVersions` | `document360.api.articles.bulkDeleteArticleVersions` | `destructive` | Delete multiple article versions |
| `articles.bulkPublishArticle` | `document360.api.articles.bulkPublishArticle` | `destructive` | Publishes multiple articles |
| `articles.bulkUnpublishArticle` | `document360.api.articles.bulkUnpublishArticle` | `destructive` | Unpublishes multiple articles |
| `articles.bulkUpdateArticle` | `document360.api.articles.bulkUpdateArticle` | `destructive` | Updates multiple articles |
| `articles.createArticle` | `document360.api.articles.createArticle` | `write` | Adds an article to an existing category |
| `articles.delete` | `document360.api.articles.delete` | `destructive` | Deletes an article with an ID |
| `articles.deleteArticleVersion` | `document360.api.articles.deleteArticleVersion` | `destructive` | Deletes an article version |
| `articles.deleteArticleVersionWithLangCode` | `document360.api.articles.deleteArticleVersionWithLangCode` | `destructive` | Deletes an article version |
| `articles.forkArticleVersion` | `document360.api.articles.forkArticleVersion` | `write` | Forks an article with an id |
| `articles.getArticle` | `document360.api.articles.getArticle` | `read` | Gets an article |
| `articles.getArticleSettings` | `document360.api.articles.getArticleSettings` | `read` | Gets settings for the article |
| `articles.getArticleSettingsWithLangCode` | `document360.api.articles.getArticleSettingsWithLangCode` | `read` | Gets settings for the article |
| `articles.getArticleVersion` | `document360.api.articles.getArticleVersion` | `read` | Gets article by a version number |
| `articles.getArticleVersions` | `document360.api.articles.getArticleVersions` | `read` | Gets all article versions |
| `articles.getArticleVersionsWithLangCode` | `document360.api.articles.getArticleVersionsWithLangCode` | `read` | Gets all article versions |
| `articles.getArticleVersionWithLangCode` | `document360.api.articles.getArticleVersionWithLangCode` | `read` | Gets article by a version number |
| `articles.getByUrl` | `document360.api.articles.getByUrl` | `read` | Gets an article by URL |
| `articles.publishArticle` | `document360.api.articles.publishArticle` | `destructive` | Publishes an article with an id |
| `articles.publishArticleWithLangCode` | `document360.api.articles.publishArticleWithLangCode` | `destructive` | Publishes an article with an id |
| `articles.unpublishArticleWithLangCode` | `document360.api.articles.unpublishArticleWithLangCode` | `destructive` | Unpublishes an article with an id |
| `articles.updateArticle` | `document360.api.articles.updateArticle` | `write` | Updates an article with the ID |
| `articles.updateArticleDescription` | `document360.api.articles.updateArticleDescription` | `write` | Update the article description |
| `articles.updateArticleDescriptionWithLangCode` | `document360.api.articles.updateArticleDescriptionWithLangCode` | `write` | Update the article description |
| `articles.updateArticleSettings` | `document360.api.articles.updateArticleSettings` | `write` | Updates settings for the article |
| `articles.updateArticleSettingsWithLangCode` | `document360.api.articles.updateArticleSettingsWithLangCode` | `write` | Updates settings for the article |
| `articles.updateArticleWorkflowStatus` | `document360.api.articles.updateArticleWorkflowStatus` | `write` | Update workflow status of the articles |
| `categories.addCategory` | `document360.api.categories.addCategory` | `write` | Adds a new category |
| `categories.bulkCreateCategory` | `document360.api.categories.bulkCreateCategory` | `destructive` | Adds multiple categories |
| `categories.bulkDeleteCategoryVersions` | `document360.api.categories.bulkDeleteCategoryVersions` | `destructive` | Delete multiple category versions |
| `categories.bulkPublishCategories` | `document360.api.categories.bulkPublishCategories` | `destructive` | Publishes multiple categories |
| `categories.bulkUnpublishCategories` | `document360.api.categories.bulkUnpublishCategories` | `destructive` | Unpublishes multiple categories |
| `categories.bulkUpdateCategoryContent` | `document360.api.categories.bulkUpdateCategoryContent` | `destructive` | Updates multiple category page contents |
| `categories.deleteCategory` | `document360.api.categories.deleteCategory` | `destructive` | Deletes a category with an ID |
| `categories.deleteCategoryVersion` | `document360.api.categories.deleteCategoryVersion` | `destructive` | Deletes a category version |
| `categories.deleteCategoryVersionWithLangCode` | `document360.api.categories.deleteCategoryVersionWithLangCode` | `destructive` | Deletes a category version |
| `categories.forkCategoryVersion` | `document360.api.categories.forkCategoryVersion` | `write` | Forks a category page with an id |
| `categories.getByUrl` | `document360.api.categories.getByUrl` | `read` | Gets a category by URL |
| `categories.getCategory` | `document360.api.categories.getCategory` | `read` | Gets a category by ID with its articles and direct child categories metadata |
| `categories.getCategoryData` | `document360.api.categories.getCategoryData` | `read` | Gets category page content with an ID |
| `categories.getCategoryDataByVersion` | `document360.api.categories.getCategoryDataByVersion` | `read` | Gets category page content with an ID |
| `categories.getCategoryDataByVersionWithLangCode` | `document360.api.categories.getCategoryDataByVersionWithLangCode` | `read` | Gets category page content with an ID |
| `categories.getCategoryDataVersions` | `document360.api.categories.getCategoryDataVersions` | `read` | Gets category page versions |
| `categories.getCategoryDataVersionsWithLangCode` | `document360.api.categories.getCategoryDataVersionsWithLangCode` | `read` | Gets category page versions |
| `categories.getCategorySettings` | `document360.api.categories.getCategorySettings` | `read` | Gets settings for the category |
| `categories.getCategorySettingsWithLangCode` | `document360.api.categories.getCategorySettingsWithLangCode` | `read` | Gets settings for the category |
| `categories.publishCategory` | `document360.api.categories.publishCategory` | `destructive` | Publishes a category with an id |
| `categories.publishCategoryWithLangCode` | `document360.api.categories.publishCategoryWithLangCode` | `destructive` | Publishes a category with an id |
| `categories.unpublishCategoryWithLangCode` | `document360.api.categories.unpublishCategoryWithLangCode` | `destructive` | Unpublishes a category with an id |
| `categories.updateCategory` | `document360.api.categories.updateCategory` | `write` | Updates a category with the ID |
| `categories.updateCategoryContent` | `document360.api.categories.updateCategoryContent` | `write` | Updates a category page content with the ID |
| `categories.updateCategoryDescription` | `document360.api.categories.updateCategoryDescription` | `write` | Updates the category description |
| `categories.updateCategoryDescriptionWithLangCode` | `document360.api.categories.updateCategoryDescriptionWithLangCode` | `write` | Updates the category description |
| `categories.updateCategorySettings` | `document360.api.categories.updateCategorySettings` | `write` | Updates settings for the category |
| `categories.updateCategorySettingsWithLangCode` | `document360.api.categories.updateCategorySettingsWithLangCode` | `write` | Updates settings for the category |
| `categories.updateCategoryType` | `document360.api.categories.updateCategoryType` | `write` | Updates the category type |
| `categories.updateCategoryWorkflowStatus` | `document360.api.categories.updateCategoryWorkflowStatus` | `write` | Update workflow status of the categories |
| `customField.getCustomFieldDefinitions` | `document360.api.customField.getCustomFieldDefinitions` | `read` | Gets all custom field definitions. |
| `drive.addFiles` | `document360.api.drive.addFiles` | `write` | Adds files to Drive |
| `drive.addFileTags` | `document360.api.drive.addFileTags` | `write` | Adds tags to a file using file ID |
| `drive.addFolders` | `document360.api.drive.addFolders` | `write` | Adds a new folder to Drive |
| `drive.copyFileAndFolder` | `document360.api.drive.copyFileAndFolder` | `write` | Copies a file from one folder to another |
| `drive.deleteFiles` | `document360.api.drive.deleteFiles` | `destructive` | Deletes a file using file ID |
| `drive.deleteFolder` | `document360.api.drive.deleteFolder` | `destructive` | Deletes a folder |
| `drive.deleteTagsInFiles` | `document360.api.drive.deleteTagsInFiles` | `destructive` | Deletes tags from a file |
| `drive.getFolders` | `document360.api.drive.getFolders` | `read` | Gets folders information |
| `drive.getMediaFileDetails` | `document360.api.drive.getMediaFileDetails` | `read` | Gets file information |
| `drive.getMediaFilesInArticle` | `document360.api.drive.getMediaFilesInArticle` | `read` | Gets all media files inserted in the article |
| `drive.getMediaFolderInfo` | `document360.api.drive.getMediaFolderInfo` | `read` | Gets folder information by folder ID |
| `drive.getTaskStatus` | `document360.api.drive.getTaskStatus` | `read` | Gets the status of a delete-file operation |
| `drive.searchInDrive` | `document360.api.drive.searchInDrive` | `read` | Searches Drive — files and folders |
| `drive.updateFile` | `document360.api.drive.updateFile` | `write` | Moves a file with file ID |
| `drive.updateFolder` | `document360.api.drive.updateFolder` | `write` | Updates a folder with ID |
| `language.getLanguage` | `document360.api.language.getLanguage` | `read` | Gets all languages configured for a workspace |
| `project.export` | `document360.api.project.export` | `destructive` | Starts a new export |
| `project.getAllSchemes` | `document360.api.project.getAllSchemes` | `read` | Gets all SSO schemes configured for the project |
| `project.getDocumentByUrl` | `document360.api.project.getDocumentByUrl` | `read` | Gets a document (article or category) by URL path |
| `project.getExportStatus` | `document360.api.project.getExportStatus` | `read` | Gets the status of an export |
| `project.getImportStatus` | `document360.api.project.getImportStatus` | `read` | Gets the status of an import |
| `project.getWorkflows` | `document360.api.project.getWorkflows` | `read` | Gets the workflows of a project |
| `project.getWorkflowStatusesByProjectId` | `document360.api.project.getWorkflowStatusesByProjectId` | `read` | Gets all workflow statuses for a project |
| `project.import` | `document360.api.project.import` | `destructive` | Imports documentation |
| `projectVersions.getApiDefinitionId` | `document360.api.projectVersions.getApiDefinitionId` | `read` | Gets the list of API references within a workspace |
| `projectVersions.getArticles` | `document360.api.projectVersions.getArticles` | `read` | Gets the list of articles within a workspace |
| `projectVersions.getCategories` | `document360.api.projectVersions.getCategories` | `read` | Gets the category hierarchy within a workspace |
| `projectVersions.getProjectVersions` | `document360.api.projectVersions.getProjectVersions` | `read` | Gets the list of workspaces (project versions) in the project |
| `projectVersions.getPublicAISearchAnswer` | `document360.api.projectVersions.getPublicAISearchAnswer` | `destructive` | Performs an AI assistive search within a workspace |
| `projectVersions.postPublicAISearchAnswerFeedback` | `document360.api.projectVersions.postPublicAISearchAnswerFeedback` | `destructive` | Provides feedback for an AI assistive search response |
| `projectVersions.searchProjectVersion` | `document360.api.projectVersions.searchProjectVersion` | `read` | Searches for a phrase inside a workspace |
| `readers.addReader` | `document360.api.readers.addReader` | `destructive` | Adds a new reader |
| `readers.addReaderGroup` | `document360.api.readers.addReaderGroup` | `destructive` | Adds a new reader group |
| `readers.deleteJWTReaders` | `document360.api.readers.deleteJWTReaders` | `destructive` | Deletes JWT readers from the project |
| `readers.deleteReader` | `document360.api.readers.deleteReader` | `destructive` | Deletes a reader from the project |
| `readers.deleteReaderGroup` | `document360.api.readers.deleteReaderGroup` | `destructive` | Deletes a reader group |
| `readers.getAllReaderGroups` | `document360.api.readers.getAllReaderGroups` | `read` | Gets all reader groups |
| `readers.getAllReaders` | `document360.api.readers.getAllReaders` | `read` | Gets all available readers from the project |
| `readers.getReaderGroupById` | `document360.api.readers.getReaderGroupById` | `read` | Gets a reader group via group id |
| `readers.updateReader` | `document360.api.readers.updateReader` | `write` | Updates a reader |
| `readers.updateReaderGroup` | `document360.api.readers.updateReaderGroup` | `write` | Updates a reader group |
| `teams.addTeamAccount` | `document360.api.teams.addTeamAccount` | `destructive` | Adds a new team account |
| `teams.deleteUser` | `document360.api.teams.deleteUser` | `destructive` | Deletes a team account with an ID. A reader's id, or a pending reader invitation's id, gets `success: false` with "Invalid Team Account id: {userId}" and nothing is deleted. |
| `teams.editContentRole` | `document360.api.teams.editContentRole` | `destructive` | Updates the content roles of an individual team account |
| `teams.editPortalRole` | `document360.api.teams.editPortalRole` | `destructive` | Updates the portal role of an individual team account |
| `teams.editUserGroups` | `document360.api.teams.editUserGroups` | `destructive` | Modifies the groups associated with a team account |
| `teams.emailExists` | `document360.api.teams.emailExists` | `read` | Checks if an email already exists in the project |
| `teams.getAllRoles` | `document360.api.teams.getAllRoles` | `read` | Gets all available roles, including default and custom roles |
| `teams.getAllTeamAccounts` | `document360.api.teams.getAllTeamAccounts` | `read` | Gets all team accounts |
| `teams.getAllUserGroups` | `document360.api.teams.getAllUserGroups` | `read` | Gets all team groups |
| `teams.getUserById` | `document360.api.teams.getUserById` | `read` | Gets complete team account details by ID. A reader's id, or an id not in the project, gets `success: false` with "The user id {userId} does not exist." |
| `translations.getArticlesForTranslation` | `document360.api.translations.getArticlesForTranslation` | `read` | Gets articles by translation status |

## Auth

Use the project API token as `api_key`. Set `region` to `global` or `eu` for the default European host (`apihub.document360.io`), or `us` for `apihub.us.document360.io`.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/document360

## License

Apache-2.0
