# @corsair-dev/domo

Query and manage Domo datasets, stream executions, cards, dashboards, users, groups, and projects.

## Install

```bash
pnpm add @corsair-dev/domo
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accounts.create` | `domo.api.accounts.create` | `destructive` | When creating an Account, you must specify the Account Type properties. The Account Type properties are different, depending on the type of Account you are trying to create. To retrieve which Account Type properties to specify, use the GET /v1/accounts/account-types/{ACCOUNT_TYPE_ID} endpoint. |
| `accounts.delete` | `domo.api.accounts.delete` | `destructive` | Deletes an Account from your Domo instance. Warning This is destructive and cannot be reversed. |
| `accounts.get` | `domo.api.accounts.get` | `read` | Retrieves the details of an existing account. |
| `accounts.list` | `domo.api.accounts.list` | `read` | Get a list of all Accounts for which the user has permissions. |
| `accounts.update` | `domo.api.accounts.update` | `destructive` | Updates the specified Account’s metadata as well as the Account’s Type properties. |
| `accountTypes.get` | `domo.api.accountTypes.get` | `read` | Retrieve the details of an account type. This includes information on the properties required to create an Account of this type. |
| `accountTypes.list` | `domo.api.accountTypes.list` | `read` | Get a list of all Account Types for which the user has permissions. |
| `activity.list` | `domo.api.activity.list` | `read` | Retrieves activity log entries. |
| `cards.addDrillView` | `domo.api.cards.addDrillView` | `destructive` | Adds a new drill view definition to an existing Card. |
| `cards.createChart` | `domo.api.cards.createChart` | `destructive` | Create a new Card to visualize data from an existing DataSet. |
| `cards.get` | `domo.api.cards.get` | `read` | Retrieve a card by the content URN returned by the card list. |
| `cards.getChartDefinition` | `domo.api.cards.getChartDefinition` | `read` | Retrieves the definition for an existing chart Card. |
| `cards.getDrillProperties` | `domo.api.cards.getDrillProperties` | `read` | Retrieves drill views of a Card. |
| `cards.list` | `domo.api.cards.list` | `read` | Get a list of Cards for which the user has permission. Use `limit` in conjunction with `offset` for pagination. |
| `cards.updateChartDefinition` | `domo.api.cards.updateChartDefinition` | `destructive` | Updates definition of an existing chart Card. |
| `datasetPolicies.create` | `domo.api.datasetPolicies.create` | `destructive` | Create a PDP policy for user and or group access to data within a DataSet. Users and groups must exist before creating PDP policy. The number of characters for the list of values for a single PDP policy, including a delimiter character for each value, must be less than 255 characters. |
| `datasetPolicies.delete` | `domo.api.datasetPolicies.delete` | `destructive` | Permanently deletes a PDP policy on a DataSet in your Domo instance. Warning This is destructive and cannot be reversed. |
| `datasetPolicies.get` | `domo.api.datasetPolicies.get` | `read` | Retrieve a policy from a DataSet within Domo. A DataSet is required for a PDP policy to exist. |
| `datasetPolicies.list` | `domo.api.datasetPolicies.list` | `read` | List the Personalized Data Permission (PDP) policies for a specified DataSet. |
| `datasetPolicies.update` | `domo.api.datasetPolicies.update` | `destructive` | Update the specific PDP policy for a DataSet by providing values to parameters passed. The number of characters for the list of values for a single PDP policy, including a delimiter character for each value, must be less than 255 characters. |
| `datasets.create` | `domo.api.datasets.create` | `destructive` | Creates a new DataSet in your Domo instance. Once a DataSet has been created, data can be imported into the DataSet. |
| `datasets.delete` | `domo.api.datasets.delete` | `destructive` | Permanently deletes a DataSet from your Domo instance. This can be done for all DataSets, not just those created through the API. Warning This is destructive and cannot be reversed. |
| `datasets.exportCsv` | `domo.api.datasets.exportCsv` | `read` | Export data from a DataSet in your Domo instance. Data types will be exported as they are currently stored in the dataset. In addition, the only supported export type is CSV. |
| `datasets.get` | `domo.api.datasets.get` | `read` | Retrieves the details of an existing DataSet. |
| `datasets.importCsv` | `domo.api.datasets.importCsv` | `destructive` | Import data into a DataSet in your Domo instance. You can replace everything or append new data. |
| `datasets.list` | `domo.api.datasets.list` | `read` | Get a list of all DataSets in your Domo instance. |
| `datasets.query` | `domo.api.datasets.query` | `read` | Queries the data in an existing Domo DataSet. |
| `datasets.update` | `domo.api.datasets.update` | `destructive` | Updates the specified DataSet’s metadata by providing values to parameters passed. Appending _Data_ To import additional rows into an existing DataSet, use the DataSet Import endpoint or the Simple API (https://developer.domo.com/portal/d984e2fec9b18-import-data-into-data-set). |
| `groups.create` | `domo.api.groups.create` | `destructive` | Creates a new group in your Domo instance. |
| `groups.delete` | `domo.api.groups.delete` | `destructive` | Permanently deletes a group from your Domo instance. Warning This is destructive and cannot be reversed. |
| `groups.get` | `domo.api.groups.get` | `read` | Retrieves the details of an existing group. |
| `groups.list` | `domo.api.groups.list` | `read` | Get a list of all groups in your Domo instance. |
| `groups.update` | `domo.api.groups.update` | `destructive` | Updates the specified group by providing values to parameters passed. Any parameter left out of the request will cause the specific group’s attribute to remain unchanged. |
| `groupUsers.add` | `domo.api.groupUsers.add` | `destructive` | Add user to a group in your Domo instance. |
| `groupUsers.list` | `domo.api.groupUsers.list` | `read` | List the users in a group in your Domo instance. |
| `groupUsers.remove` | `domo.api.groupUsers.remove` | `destructive` | Remove a user from a group in your Domo instance. |
| `jsonDatasets.create` | `domo.api.jsonDatasets.create` | `destructive` | Creates a new DataSet in your Domo instance. Once the DataSet has been created, data can then be imported into the DataSet. |
| `jsonDatasets.importRows` | `domo.api.jsonDatasets.importRows` | `destructive` | Imports data into an already existing DataSet in your Domo instance. |
| `pageCollections.create` | `domo.api.pageCollections.create` | `destructive` | Create a page collection for the specified Domo resource. |
| `pageCollections.delete` | `domo.api.pageCollections.delete` | `destructive` | Permanently deletes a page collection from your Domo instance. Warning This is destructive and cannot be reversed. |
| `pageCollections.list` | `domo.api.pageCollections.list` | `read` | Retrieve a page collection for the specified Domo resource. |
| `pageCollections.update` | `domo.api.pageCollections.update` | `destructive` | Update a page collection for the specified Domo resource. |
| `pages.create` | `domo.api.pages.create` | `destructive` | Creates a new page in your Domo instance. |
| `pages.delete` | `domo.api.pages.delete` | `destructive` | Permanently deletes a page from your Domo instance. Warning This is destructive and cannot be reversed. |
| `pages.get` | `domo.api.pages.get` | `read` | Retrieves the details of an existing page. |
| `pages.list` | `domo.api.pages.list` | `read` | Get a list of all pages in your Domo instance. |
| `pages.update` | `domo.api.pages.update` | `destructive` | Updates the specified page by providing values to parameters passed. Any parameter left out of the request will cause the specific page’s attribute to remain unchanged. Also, collections cannot be added or removed via this endpoint, only reordered. Giving access to a user or group will also cause that user or group to have access to the parent page (if the page is a subpage). Moving a page by updating the parentId will also cause everyone with access to the page to have access to the new parent page. |
| `projectLists.create` | `domo.api.projectLists.create` | `destructive` | Creates a new list within the given project id. |
| `projectLists.delete` | `domo.api.projectLists.delete` | `destructive` | Permanently deletes a list from your Domo instance. Warning This is destructive and cannot be reversed. |
| `projectLists.get` | `domo.api.projectLists.get` | `read` | Retrieves the details of an individual list given a project id and a list id. |
| `projectLists.list` | `domo.api.projectLists.list` | `read` | Retrieves all lists available within a given project id. |
| `projectLists.update` | `domo.api.projectLists.update` | `destructive` | Update the details of a list given an existing project id and list id. |
| `projectMembers.list` | `domo.api.projectMembers.list` | `read` | Retrieves a list of ids of the users that are members of the given project id. |
| `projectMembers.update` | `domo.api.projectMembers.update` | `destructive` | Update the members of a given project id. |
| `projects.create` | `domo.api.projects.create` | `destructive` | Create a new project in your Domo instance. |
| `projects.delete` | `domo.api.projects.delete` | `destructive` | Permanently deletes a project from your Domo instance. Warning This is destructive and cannot be reversed. |
| `projects.get` | `domo.api.projects.get` | `read` | Retrieves the details of an individual existing project given a project id. Use the special project ID `me` to return your personal project. |
| `projects.list` | `domo.api.projects.list` | `read` | Retrieves a list of all projects that the client scope has access to. |
| `projects.update` | `domo.api.projects.update` | `destructive` | Updates attributes of an existing project in your Domo instance. The following properties are read-only and cannot be updated with this request: - `id` - `members` - `createdBy` - `createdDate`. |
| `streamExecutions.abort` | `domo.api.streamExecutions.abort` | `destructive` | If needed during an execution, aborts an entire Stream execution. Best Practice To abort the current stream execution within request, simply identify the Stream’s ID within the request. |
| `streamExecutions.commit` | `domo.api.streamExecutions.commit` | `destructive` | Commits stream execution to import combined set of data parts that have been successfully uploaded. Known Limitation By default, the Stream API only supports the ability to execute a commit every 15 minutes. For valid use cases, contact Domo Support if you would like to execute commits more frequently than 15 minutes. |
| `streamExecutions.create` | `domo.api.streamExecutions.create` | `destructive` | When you’re ready to upload data to your DataSet via a Stream, you first tell Domo that you’re ready to start sending data by creating an Execution. |
| `streamExecutions.get` | `domo.api.streamExecutions.get` | `read` | Import data into a DataSet in your Domo instance. This request will replace the data currently in the DataSet. Known Limitation The only supported content type is currently CSV format. Best Practice To upload data in CSV format, the Domo specification used for representing data grids in CSV format closely follows the RFC standard for CSV (RFC-4180). For more details on correct CSV formatting, click here. |
| `streamExecutions.list` | `domo.api.streamExecutions.list` | `read` | Returns all Stream Execution objects that meet argument criteria from original request. |
| `streamExecutions.uploadPart` | `domo.api.streamExecutions.uploadPart` | `destructive` | Creates a data part within the Stream execution to upload chunks of rows to the DataSet. The calling client should keep track of parts and order them accordingly in an increasing sequence. If a part upload fails, retry the upload as all parts must be present before committing the stream execution. Best Practice Parts can be uploaded simultaneously in separate threads assuming that each part has a distinct part ID and is ordered correctly. To reduce upload time, compress each data as a gzip file (application/gzip). |
| `streams.create` | `domo.api.streams.create` | `destructive` | When creating a Stream, specify the DataSet properties (name and description) and as a convenience, the create Stream API will create a DataSet for you. Streams support both append and replace import methods, as well as Upsert. In order to create an Upsert dataset you must specify the Upsert key column(s) in keyColumnNames and set updateMethod to APPEND. Limitation The StreamAPI currently only allows you to import data to a DataSet created via the Stream API. For example, it is currently not supported to import data to a DataSet created by a Domo Connector. |
| `streams.delete` | `domo.api.streams.delete` | `destructive` | Deletes a Stream from your Domo instance. This does not a delete the associated DataSet. Warning This is destructive and cannot be reversed. |
| `streams.get` | `domo.api.streams.get` | `read` | Retrieves the details of an existing stream. |
| `streams.list` | `domo.api.streams.list` | `read` | Get a list of all Streams for which the user has view permissions. |
| `streams.search` | `domo.api.streams.search` | `read` | Returns all Stream objects that meet argument criteria from original request. |
| `streams.update` | `domo.api.streams.update` | `destructive` | Updates the specified Stream’s metadata by providing values to parameters passed. |
| `taskAttachments.delete` | `domo.api.taskAttachments.delete` | `destructive` | Permanently deletes an attachment from your task. Warning This is destructive and cannot be reversed. |
| `taskAttachments.list` | `domo.api.taskAttachments.list` | `read` | Retrieve details about all of the attachments belonging to a particular task. |
| `tasks.create` | `domo.api.tasks.create` | `destructive` | Add a task to a project list. |
| `tasks.get` | `domo.api.tasks.get` | `read` | Retrieves an individual task from a given project id and list id. |
| `tasks.list` | `domo.api.tasks.list` | `read` | Retrieves all tasks from a given project id. |
| `tasks.listByList` | `domo.api.tasks.listByList` | `read` | Retrieves all tasks from a given project id and list id. |
| `tasks.update` | `domo.api.tasks.update` | `destructive` | Update the details of a task given an existing project id, list id, and task id. |
| `users.create` | `domo.api.users.create` | `destructive` | Creates a new user in your Domo instance. |
| `users.get` | `domo.api.users.get` | `read` | Retrieves the details of an existing user. |
| `users.list` | `domo.api.users.list` | `read` | Get a list of all users in your Domo instance. |
| `users.update` | `domo.api.users.update` | `destructive` | Updates the specified user by providing values to parameters passed. Any parameter left out of the request will cause the specific user’s attribute to remain unchanged. Known Limitation Currently all user fields are required. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/domo

## License

Apache-2.0
