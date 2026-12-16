# @corsair-dev/feathery

Manage Feathery forms, submissions, documents, data hubs, and workspaces.

## Install

```bash
pnpm add @corsair-dev/feathery
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accounts.get` | `feathery.api.accounts.get` | `read` | Retrieve your Feathery account information. |
| `accounts.invite` | `feathery.api.accounts.invite` | `destructive` | Invite new users to your Feathery team. |
| `accounts.removeMany` | `feathery.api.accounts.removeMany` | `destructive` | Remove user from your Feathery team. |
| `accounts.updateMany` | `feathery.api.accounts.updateMany` | `destructive` | Edit a Feathery account. |
| `computerAgents.getRun` | `feathery.api.computerAgents.getRun` | `read` | Retrieve the status and result of a computer agent run, along with the data stored on its user / submission. Poll this endpoint until status is succeeded, failed, or cancelled. |
| `computerAgents.listRuns` | `feathery.api.computerAgents.listRuns` | `read` | List a computer agent's runs, newest first. |
| `dataHubEntries.act` | `feathery.api.dataHubEntries.act` | `destructive` | Create, fetch, update, or delete data hub entries with typed filters and optional relation changes. |
| `dataHubEntries.list` | `feathery.api.dataHubEntries.list` | `read` | List a page of a data hub's entries in the mode (Live/Test) of your API key. |
| `documents.fill` | `feathery.api.documents.fill` | `destructive` | Fill a document template and optionally send the result to a specified signer. |
| `documents.list` | `feathery.api.documents.list` | `read` | List document templates uploaded by your team. |
| `documents.uploadMany` | `feathery.api.documents.uploadMany` | `destructive` | Upload document template files with optional metadata keyed by filename. |
| `envelopes.delete` | `feathery.api.envelopes.delete` | `destructive` | Delete a specific Feathery document envelope. |
| `envelopes.list` | `feathery.api.envelopes.list` | `read` | List document envelopes that your users have filled out in Feathery. You can find the envelopes corresponding to either a particular document template or a particular submission. |
| `extractionRuns.list` | `feathery.api.extractionRuns.list` | `read` | List runs for a specific AI document extraction. |
| `extractions.get` | `feathery.api.extractions.get` | `read` | Retrieve full configuration details for a single extraction, including all queries, variants, and active integrations. |
| `extractions.list` | `feathery.api.extractions.list` | `read` | List all extractions for your organization. Requires the Document Intelligence feature to be enabled on your account. |
| `extractions.run` | `feathery.api.extractions.run` | `destructive` | Extract data from documents you send to Feathery via API. The extraction must already be defined in your Feathery account, and you must have document intelligence enabled. |
| `formDefaults.get` | `feathery.api.formDefaults.get` | `read` | Fetch the form settings your team applies to newly created forms. |
| `formDefaults.update` | `feathery.api.formDefaults.update` | `destructive` | Set the form settings your team applies to newly created forms, so you don't have to configure them one form at a time. |
| `forms.copy` | `feathery.api.forms.copy` | `destructive` | Copy a form by its identifier into a form with a new name. |
| `forms.create` | `feathery.api.forms.create` | `destructive` | Create a form by copying a template and its integrations, with custom steps, navigation and logic. |
| `forms.delete` | `feathery.api.forms.delete` | `destructive` | Delete a specific form. |
| `forms.get` | `feathery.api.forms.get` | `read` | Retrieve the schema of a form created in Feathery. |
| `forms.list` | `feathery.api.forms.list` | `read` | List your Feathery forms. |
| `forms.update` | `feathery.api.forms.update` | `destructive` | Change form settings, including publication, webhook destinations, and replacement of code or logic rules. |
| `hiddenFields.create` | `feathery.api.hiddenFields.create` | `write` | Create multiple hidden fields in your Feathery account by passing an array of field objects. Bulk creation is limited to 100 fields per request. |
| `hiddenFields.deleteMany` | `feathery.api.hiddenFields.deleteMany` | `destructive` | Delete one or more hidden fields from your Feathery account. |
| `hiddenFields.list` | `feathery.api.hiddenFields.list` | `read` | List all hidden fields in your Feathery account. |
| `hiddenFields.updateMany` | `feathery.api.hiddenFields.updateMany` | `destructive` | Edit one or more hidden fields in your Feathery account by passing an array of field objects. Bulk edits are limited to 100 fields per request. |
| `logs.listAudit` | `feathery.api.logs.listAudit` | `read` | List audit events. Reuse next_cursor to fetch another page or poll a pending response after the returned retry delay. |
| `logs.listConnectorErrors` | `feathery.api.logs.listConnectorErrors` | `read` | List all recent response errors from API connector requests triggered from Feathery forms, up to the last week of data. |
| `logs.listEmailIssues` | `feathery.api.logs.listEmailIssues` | `read` | List all Bounce and Complaint events that occured when sending emails using Feathery. |
| `logs.listExtractionEmails` | `feathery.api.logs.listExtractionEmails` | `read` | List emails that triggered an AI extraction and were then forwarded. |
| `logs.listFormEmails` | `feathery.api.logs.listFormEmails` | `read` | List all recent emails sent via Feathery's email integration, up to the last week of data. |
| `logs.listQuikRequests` | `feathery.api.logs.listQuikRequests` | `read` | List all recent Quik integration requests and responses triggered from Feathery forms, up to the last week of data. |
| `logs.listWebhookErrors` | `feathery.api.logs.listWebhookErrors` | `read` | List webhook delivery failures and status metadata without logged request and response contents. |
| `oneTimeLinks.create` | `feathery.api.oneTimeLinks.create` | `destructive` | Create a restricted access link for a form submission. The output contains the access URL. |
| `oneTimeLinks.list` | `feathery.api.oneTimeLinks.list` | `read` | List one-time link statuses for a form, omitting the credential and URL. |
| `oneTimeLinks.revoke` | `feathery.api.oneTimeLinks.revoke` | `destructive` | Revoke a specific one-time link. The link stops opening its form immediately, and the response returns the link in its final state rather than an empty body. Revoking a link that is already revoked leaves it unchanged. |
| `submissions.exportPdf` | `feathery.api.submissions.exportPdf` | `destructive` | Start a single or bulk PDF export. The approved call returns download URLs that may take time to become available. |
| `submissions.list` | `feathery.api.submissions.list` | `read` | List submission data for a particular form. |
| `submissions.upsert` | `feathery.api.submissions.upsert` | `destructive` | Write field data to a submission and optionally mark it complete or generate documents. |
| `users.delete` | `feathery.api.users.delete` | `destructive` | Delete a specific user. |
| `users.ensure` | `feathery.api.users.ensure` | `write` | Create, update, or retrieve the information of a specific user. |
| `users.getSession` | `feathery.api.users.getSession` | `read` | Get form session data for a user, including all forms and their progress. |
| `users.list` | `feathery.api.users.list` | `read` | List all of your users in Feathery. A user is equivalent to their form submissions across all forms. |
| `users.listEvents` | `feathery.api.users.listEvents` | `read` | Get the form events for a user, including when they loaded, completed, or skipped a given step. |
| `users.listFields` | `feathery.api.users.listFields` | `read` | For a specific user, list all of the field data they submitted. |
| `workspaces.create` | `feathery.api.workspaces.create` | `write` | Create a new workspace connected to your main account. If querying with the test API key, will create a test workspace. |
| `workspaces.createForm` | `feathery.api.workspaces.createForm` | `destructive` | Create a form in your workspace from one of your admin account forms or custom templates. |
| `workspaces.delete` | `feathery.api.workspaces.delete` | `destructive` | Delete a workspace connected to your main Feathery account. |
| `workspaces.get` | `feathery.api.workspaces.get` | `read` | Retrieve a specific Feathery workspace connected to your main account, including its API keys. This is only available for Feathery's white label product. If querying with the test API key, will only return test API keys. |
| `workspaces.list` | `feathery.api.workspaces.list` | `read` | List all of the Feathery workspaces connected to your main account. This is only available for Feathery's white label product. If querying with the test API key, will only return test workspaces. |
| `workspaces.listFormReport` | `feathery.api.workspaces.listFormReport` | `read` | Paginated report of all child workspaces, each with a list of their forms and per-field-type usage stats. Also returns field_types, the full list of standard field type values. This is only available for Feathery's white label product. If querying with the test API key, only test workspaces are returned. |
| `workspaces.listSubmissionReport` | `feathery.api.workspaces.listSubmissionReport` | `read` | For each workspace, returns the number of completed submissions within a billing cycle, optionally broken down by hidden field id. This is only available for Feathery's white label product. If querying with the test API key, only test workspaces are returned. |
| `workspaces.update` | `feathery.api.workspaces.update` | `destructive` | Update an existing workspace connected to your main account. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/feathery

## License

Apache-2.0
