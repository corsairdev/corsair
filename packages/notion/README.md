# @corsair-dev/notion

Notion plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/notion
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `agents.batch` | `notion.api.agents.batch` | `destructive` | Apply many agent changes (update_status, update_credit_limit, delete) in one async task; poll it with asyncTasks.get. Credit limits and deletes need a personal access token. Needs a Business plan or above. |
| `agents.delete` | `notion.api.agents.delete` | `destructive` | Soft-delete a Custom Agent. Needs a personal access token; a connection (integration) token gets 403 restricted_resource. Needs a Business plan or above. |
| `agents.get` | `notion.api.agents.get` | `read` | One Custom Agent's settings, triggers and connections. Pass notion_ai with a personal access token for the personal agent. Needs a Business plan or above. |
| `agents.getInsights` | `notion.api.agents.getInsights` | `read` | Credits used and runs completed by an agent in a time range (unix seconds). Needs a Business plan or above. |
| `agents.query` | `notion.api.agents.query` | `read` | Find the Custom Agents shared with this connection (and, with a personal access token, its user's agents plus the personal agent notion_ai). Needs a Business plan or above. |
| `agents.update` | `notion.api.agents.update` | `write` | Change a Custom Agent's name, description, model or status (active or disabled). A connection needs the Edit selected agents capability. Needs a Business plan or above. |
| `agents.updateCreditLimit` | `notion.api.agents.updateCreditLimit` | `write` | Set or clear (null) a Custom Agent's credit limit. Needs a personal access token; a connection (integration) token gets 403 restricted_resource. Needs a Business plan or above. |
| `asyncTasks.get` | `notion.api.asyncTasks.get` | `read` | Status and result of an async task (from pages.updateMarkdown with allow_async, or agents.batch). While status is queued, running or retrying, poll again after poll_after_seconds; succeeded and failed are final. |
| `blocks.appendBlock` | `notion.api.blocks.appendBlock` | `write` | Append new blocks to a block or page |
| `blocks.delete` | `notion.api.blocks.delete` | `destructive` | Send a block, or a page by its id, to trash. |
| `blocks.get` | `notion.api.blocks.get` | `read` | One block by id. A page id returns the page as a child_page block. |
| `blocks.getManyChildBlocks` | `notion.api.blocks.getManyChildBlocks` | `read` | Page body as blocks, one level only. Call again with the id of any block that has has_children true. Pass the page id as block_id for top-level content. Up to 100 blocks per call; while has_more is true, pass next_cursor as start_cursor |
| `blocks.update` | `notion.api.blocks.update` | `destructive` | Change a block's content (send the object under its type, e.g. paragraph: {rich_text}) or send it to trash with in_trash. |
| `comments.create` | `notion.api.comments.create` | `destructive` | Start a discussion on a page or block with parent, or reply to one with discussion_id (one of the two, not both). Give exactly one of markdown or rich_text. |
| `comments.delete` | `notion.api.comments.delete` | `destructive` | Delete a comment created by the connection. |
| `comments.get` | `notion.api.comments.get` | `read` | Retrieve one comment by ID. |
| `comments.list` | `notion.api.comments.list` | `read` | List unresolved comments on a page or block. |
| `comments.update` | `notion.api.comments.update` | `write` | Edit the content of a comment created by the connection. Give exactly one of markdown or rich_text. |
| `customEmojis.list` | `notion.api.customEmojis.list` | `read` | Custom emojis in the workspace; name finds one by its exact name. Use its id as a custom_emoji icon. |
| `databasePages.createDatabasePage` | `notion.api.databasePages.createDatabasePage` | `write` | Create a new page in a database |
| `databasePages.getDatabasePage` | `notion.api.databasePages.getDatabasePage` | `read` | Properties of any page by id, not its body; read the body with blocks.getManyChildBlocks using the page id |
| `databasePages.getManyDatabasePages` | `notion.api.databasePages.getManyDatabasePages` | `read` | Rows of one database, properties only. Read property names with databases.getDatabase first; a 404 means the database id is wrong or the database is not shared with the integration |
| `databasePages.updateDatabasePage` | `notion.api.databasePages.updateDatabasePage` | `write` | Update properties of a database page |
| `databases.create` | `notion.api.databases.create` | `write` | Create a database (with its first data source) under a page, or at the workspace level with a public integration. |
| `databases.getDatabase` | `notion.api.databases.getDatabase` | `read` | Get info about a database |
| `databases.getManyDatabases` | `notion.api.databases.getManyDatabases` | `read` | List databases accessible to the integration |
| `databases.listDataSources` | `notion.api.databases.listDataSources` | `read` | List data source IDs and names in one database. |
| `databases.searchDatabase` | `notion.api.databases.searchDatabase` | `read` | Search databases by title only. To filter rows inside a database use databasePages.getManyDatabasePages |
| `databases.update` | `notion.api.databases.update` | `destructive` | Change a database's title, description, icon, cover, inline state or lock, move it, or send it to trash. Property schemas live on data sources (dataSources.update). |
| `dataSources.create` | `notion.api.dataSources.create` | `write` | Create a data source in an existing database. |
| `dataSources.createPage` | `notion.api.dataSources.createPage` | `write` | Create a row with properties matching the selected data source. |
| `dataSources.get` | `notion.api.dataSources.get` | `read` | Retrieve a data source and its property schema. |
| `dataSources.listTemplates` | `notion.api.dataSources.listTemplates` | `read` | List page templates for a data source. |
| `dataSources.query` | `notion.api.dataSources.query` | `read` | Query rows with filters, sorting and pagination. filter_properties limits which page properties are returned. Omitting it returns only the title on Notion API 2026-12-01. |
| `dataSources.search` | `notion.api.dataSources.search` | `read` | Find accessible data sources by title, with cursor pagination. |
| `dataSources.update` | `notion.api.dataSources.update` | `destructive` | Change a data source schema, move it, or send it to trash. Removing a property can discard stored values. |
| `fileUploads.complete` | `notion.api.fileUploads.complete` | `write` | Finish a multi_part file upload after every part was sent. |
| `fileUploads.create` | `notion.api.fileUploads.create` | `write` | Start a file upload: single_part (up to 20 MB, then fileUploads.send), multi_part (fileUploads.send per part, then fileUploads.complete) or external_url (Notion fetches the file). Attach the returned id as a file_upload in blocks, pages or comments within an hour. |
| `fileUploads.get` | `notion.api.fileUploads.get` | `read` | One file upload and its status. |
| `fileUploads.list` | `notion.api.fileUploads.list` | `read` | File uploads made by this connection, newest first. status filters pending, uploaded, expired or failed. |
| `fileUploads.send` | `notion.api.fileUploads.send` | `write` | Send the file bytes (multipart) for a file upload. For multi_part uploads, send each part with part_number 1..n. |
| `meetingNotes.create` | `notion.api.meetingNotes.create` | `destructive` | Create AI meeting notes (a transcription block) from an uploaded audio or video file. Needs a plan with Notetaker (AI meeting notes). |
| `meetingNotes.createPage` | `notion.api.meetingNotes.createPage` | `write` | Create a full-page meeting note, or get or create the one for a calendar event. Needs a personal access token or a Worker; a connection token gets 403. |
| `meetingNotes.query` | `notion.api.meetingNotes.query` | `read` | Find AI meeting notes in the workspace with filters, sorts and a limit. Needs a plan with Notetaker (AI meeting notes). |
| `meetingNotes.updatePage` | `notion.api.meetingNotes.updatePage` | `write` | Link a full-page meeting note to a calendar event. Needs a personal access token or a Worker; a connection token gets 403. |
| `pages.archivePage` | `notion.api.pages.archivePage` | `destructive` | Archive (trash) a page |
| `pages.createPage` | `notion.api.pages.createPage` | `write` | Create a new page |
| `pages.get` | `notion.api.pages.get` | `read` | A page's properties (not its content) on Notion-Version 2026-12-01, where database rows have a data_source_id parent. filter_properties limits which properties come back. Read content with pages.getMarkdown or blocks.getManyChildBlocks. |
| `pages.getMarkdown` | `notion.api.pages.getMarkdown` | `read` | A page's content as Notion-flavored Markdown (v2). If truncated is true, pass the ids in unknown_block_ids back as page_id to read the rest. |
| `pages.getProperty` | `notion.api.pages.getProperty` | `read` | One property value of a page. property_id is the id exactly as Notion returned it (percent-encoded ids are sent unchanged) or the property name; a name that itself contains %XX is read as encoded, so use the id for those. Paginated for title, rich_text, relation, people and rollup values over 25 items; pass next_cursor as start_cursor. |
| `pages.move` | `notion.api.pages.move` | `write` | Move a page under another page or into a data source. |
| `pages.searchPage` | `notion.api.pages.searchPage` | `read` | Matches titles only, not page text, and only items shared with the integration, so a miss does not mean the page is absent. Pass filter {"property":"object","value":"page"} for pages only |
| `pages.update` | `notion.api.pages.update` | `destructive` | Change a page's properties, icon, cover or lock; apply a template; erase_content clears the body and in_trash sends the page to trash. |
| `pages.updateMarkdown` | `notion.api.pages.updateMarkdown` | `destructive` | Edit a page's content with Markdown: type insert_content, update_content (search and replace), replace_content_range or replace_content (replaces the whole body). With allow_async, Notion may answer with an async_task instead of the page: poll asyncTasks.get only when the returned object is async_task. |
| `sessions.cancel` | `notion.api.sessions.cancel` | `write` | Cancel a session that is queued, running or waiting for an action. Needs a Business plan or above. |
| `sessions.get` | `notion.api.sessions.get` | `read` | A session's status, title and required actions. Needs a Business plan or above. |
| `sessions.query` | `notion.api.sessions.query` | `read` | Find agent sessions this connection can read, with filters and sorts. Needs a Business plan or above. |
| `sessions.queryEvents` | `notion.api.sessions.queryEvents` | `read` | Messages, tool calls and status changes in a session, in order. Needs a Business plan or above. |
| `sessions.send` | `notion.api.sessions.send` | `destructive` | Talk to a Custom Agent: omit session_id with agent_id and message to start a session, give session_id to send another message, or actions to answer its required actions. Needs a Business plan or above. |
| `skills.get` | `notion.api.skills.get` | `read` | A temporary download URL for a skill directory (instructions and files); the id is the skill page id. |
| `skills.getPlugin` | `notion.api.skills.getPlugin` | `read` | A temporary download URL for a plugin directory (its skills and files). |
| `skills.listPlugins` | `notion.api.skills.listPlugins` | `read` | Skills plugins available to this connection. |
| `skills.upload` | `notion.api.skills.upload` | `write` | Replace a skill page's files with a gzip-compressed tar archive (up to 20 MiB). |
| `users.getManyUsers` | `notion.api.users.getManyUsers` | `read` | List all users in the workspace |
| `users.getUser` | `notion.api.users.getUser` | `read` | Get info about a user |
| `users.me` | `notion.api.users.me` | `read` | The bot user of the token in use, with its owner and workspace name. |
| `views.create` | `notion.api.views.create` | `write` | Create a view (table, board, list, calendar, timeline, gallery, form, chart, map, dashboard) on a data source, with optional filter, sorts and configuration. |
| `views.createQuery` | `notion.api.views.createQuery` | `read` | Run a view's filter and sorts and return the first page of rows (partial pages: ids only) plus a query id. Read later pages with views.getQueryResults; results are cached for 15 minutes. |
| `views.delete` | `notion.api.views.delete` | `destructive` | Delete a view from its database. |
| `views.deleteQuery` | `notion.api.views.deleteQuery` | `write` | Drop a cached view query before it expires. |
| `views.get` | `notion.api.views.get` | `read` | One view with its filter, sorts and configuration. |
| `views.getQueryResults` | `notion.api.views.getQueryResults` | `read` | Another page of results of a view query from views.createQuery. |
| `views.list` | `notion.api.views.list` | `read` | Views of a database (database_id) or data source (data_source_id). |
| `views.update` | `notion.api.views.update` | `write` | Change a view's name, filter, sorts, quick filters or configuration. Send null to clear filter or sorts. |

## Auth

Auth: API key, OAuth 2.0, Managed OAuth (default API key). Set `authType` on the plugin factory to pick one.

## Webhooks

Handles 3 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/notion

## License

Apache-2.0
