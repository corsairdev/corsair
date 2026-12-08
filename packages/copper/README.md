# @corsair-dev/copper

Work with Copper leads, people, companies, opportunities, and tasks (76 operations).

## Install

```bash
pnpm add @corsair-dev/copper
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `copper.api.account.get` | `read` | Fetch Account Details |
| `activities.create` | `copper.api.activities.create` | `write` | Create a New Activity |
| `activities.delete` | `copper.api.activities.delete` | `destructive` | Delete an Activity in Copper. |
| `activities.get` | `copper.api.activities.get` | `read` | Fetch an Activity by ID |
| `activities.search` | `copper.api.activities.search` | `read` | List Activities (Search) |
| `activityTypes.list` | `copper.api.activityTypes.list` | `read` | List Activity Types in Copper. |
| `companies.create` | `copper.api.companies.create` | `write` | Create a New Company |
| `companies.delete` | `copper.api.companies.delete` | `destructive` | Delete a Company in Copper. |
| `companies.get` | `copper.api.companies.get` | `read` | Fetch a Company by ID |
| `companies.listActivities` | `copper.api.companies.listActivities` | `read` | See a Company's Activities |
| `companies.search` | `copper.api.companies.search` | `read` | List Companies (Search) |
| `companies.update` | `copper.api.companies.update` | `write` | Update a Company in Copper. |
| `contactTypes.list` | `copper.api.contactTypes.list` | `read` | List Contact Types in Copper. |
| `customActivityTypes.create` | `copper.api.customActivityTypes.create` | `write` | Create a New Custom Activity Type |
| `customActivityTypes.get` | `copper.api.customActivityTypes.get` | `read` | Get Custom Activity Type |
| `customActivityTypes.list` | `copper.api.customActivityTypes.list` | `read` | List All Custom Activity Types |
| `customActivityTypes.update` | `copper.api.customActivityTypes.update` | `write` | Update an Existing Custom Activity Type |
| `customerSources.list` | `copper.api.customerSources.list` | `read` | List Customer Sources |
| `customFieldDefinitions.create` | `copper.api.customFieldDefinitions.create` | `write` | Create a new custom field definition |
| `customFieldDefinitions.delete` | `copper.api.customFieldDefinitions.delete` | `destructive` | Delete a Custom Field Definition |
| `customFieldDefinitions.get` | `copper.api.customFieldDefinitions.get` | `read` | Fetch a Custom Field Definition |
| `customFieldDefinitions.list` | `copper.api.customFieldDefinitions.list` | `read` | List Custom Field Definitions |
| `customFieldDefinitions.update` | `copper.api.customFieldDefinitions.update` | `write` | Update an existing custom field definition |
| `files.create` | `copper.api.files.create` | `write` | Upload 3: Relate the uploaded file to a specific entity |
| `files.get` | `copper.api.files.get` | `read` | Get metadata of a specific attached file |
| `files.list` | `copper.api.files.list` | `read` | List attached files of an entity record |
| `leads.convert` | `copper.api.leads.convert` | `destructive` | CONVERT a Lead in Copper. |
| `leads.create` | `copper.api.leads.create` | `write` | Create a New Lead in Copper. |
| `leads.delete` | `copper.api.leads.delete` | `destructive` | Delete a Lead in Copper. |
| `leads.get` | `copper.api.leads.get` | `read` | Fetch a Lead by ID in Copper. |
| `leads.listActivities` | `copper.api.leads.listActivities` | `read` | See a Lead's Activities |
| `leads.search` | `copper.api.leads.search` | `read` | List Leads (Search) in Copper. |
| `leads.update` | `copper.api.leads.update` | `write` | Update a Lead in Copper. |
| `leads.upsert` | `copper.api.leads.upsert` | `write` | UPSERT a Lead in Copper. |
| `leadStatuses.list` | `copper.api.leadStatuses.list` | `read` | List Lead Statuses in Copper. |
| `lossReasons.list` | `copper.api.lossReasons.list` | `read` | List Loss Reasons in Copper. |
| `opportunities.create` | `copper.api.opportunities.create` | `write` | Create a New Opportunity |
| `opportunities.delete` | `copper.api.opportunities.delete` | `destructive` | Delete an Opportunity |
| `opportunities.get` | `copper.api.opportunities.get` | `read` | Fetch an Opportunity by ID |
| `opportunities.search` | `copper.api.opportunities.search` | `read` | List Opportunities (Search) |
| `opportunities.update` | `copper.api.opportunities.update` | `write` | Update an Opportunity |
| `people.create` | `copper.api.people.create` | `write` | Create a New Person in Copper. |
| `people.delete` | `copper.api.people.delete` | `destructive` | Delete a Person in Copper. |
| `people.get` | `copper.api.people.get` | `read` | Fetch a Person by ID |
| `people.getByEmail` | `copper.api.people.getByEmail` | `read` | Fetch a Person by Email |
| `people.listActivities` | `copper.api.people.listActivities` | `read` | See a Person's Activities |
| `people.search` | `copper.api.people.search` | `read` | List People (Search) |
| `people.update` | `copper.api.people.update` | `write` | Update a Person in Copper. |
| `pipelines.list` | `copper.api.pipelines.list` | `read` | List Pipelines in Copper. |
| `pipelineStages.list` | `copper.api.pipelineStages.list` | `read` | List Pipeline Stages |
| `pipelineStages.listByPipeline` | `copper.api.pipelineStages.listByPipeline` | `read` | List Stages in a Pipeline |
| `projects.create` | `copper.api.projects.create` | `write` | Create a New Project |
| `projects.delete` | `copper.api.projects.delete` | `destructive` | Delete a Project in Copper. |
| `projects.get` | `copper.api.projects.get` | `read` | Fetch a Project by ID |
| `projects.search` | `copper.api.projects.search` | `read` | List Projects (Search) |
| `projects.update` | `copper.api.projects.update` | `write` | Update a Project in Copper. |
| `records.searchByCustomField` | `copper.api.records.searchByCustomField` | `read` | Search Entity (Leads, People, etc) by Custom Field |
| `relatedLinks.create` | `copper.api.relatedLinks.create` | `write` | Create a connection in Copper. |
| `relatedLinks.delete` | `copper.api.relatedLinks.delete` | `destructive` | Delete a connection in Copper. |
| `relatedLinks.list` | `copper.api.relatedLinks.list` | `read` | List the connections on specified entity |
| `relationships.create` | `copper.api.relationships.create` | `write` | Relate an existing record to an Entity |
| `relationships.list` | `copper.api.relationships.list` | `read` | View all records related to an Entity |
| `relationships.listByType` | `copper.api.relationships.listByType` | `read` | View all records of a given Entity Type related to an Entity |
| `relationships.remove` | `copper.api.relationships.remove` | `destructive` | Remove relationship between record and Entity |
| `tasks.create` | `copper.api.tasks.create` | `write` | Create a New Task in Copper. |
| `tasks.delete` | `copper.api.tasks.delete` | `destructive` | Delete a Task in Copper. |
| `tasks.get` | `copper.api.tasks.get` | `read` | Fetch a Task by ID in Copper. |
| `tasks.search` | `copper.api.tasks.search` | `read` | List Tasks (Search) in Copper. |
| `tasks.update` | `copper.api.tasks.update` | `write` | Update a Task in Copper. |
| `users.get` | `copper.api.users.get` | `read` | Fetch User by ID in Copper. |
| `users.search` | `copper.api.users.search` | `read` | List Users in Copper. |
| `webhooks.create` | `copper.api.webhooks.create` | `destructive` | Create new subscription |
| `webhooks.delete` | `copper.api.webhooks.delete` | `destructive` | Delete subscription (unsubscribe) |
| `webhooks.get` | `copper.api.webhooks.get` | `destructive` | View subscription by ID |
| `webhooks.list` | `copper.api.webhooks.list` | `destructive` | List all subscriptions |
| `webhooks.update` | `copper.api.webhooks.update` | `destructive` | Update an existing webhook subscription |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 21 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/copper

## License

Apache-2.0
