# @corsair-dev/teamtailor

Browse jobs, recruiting pipelines and organization records, then create or rename departments.

## Install

```bash
pnpm add @corsair-dev/teamtailor
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `candidates.get` | `teamtailor.api.candidates.get` | `read` | Get a record from candidates. |
| `candidates.list` | `teamtailor.api.candidates.list` | `read` | List candidates. |
| `departments.create` | `teamtailor.api.departments.create` | `write` | Create a department. |
| `departments.get` | `teamtailor.api.departments.get` | `read` | Get a record from departments. |
| `departments.list` | `teamtailor.api.departments.list` | `read` | List departments. |
| `departments.rename` | `teamtailor.api.departments.rename` | `write` | Rename a department. |
| `divisions.get` | `teamtailor.api.divisions.get` | `read` | Get a record from divisions. |
| `divisions.list` | `teamtailor.api.divisions.list` | `read` | List divisions. |
| `interviews.get` | `teamtailor.api.interviews.get` | `read` | Get a record from interviews. |
| `interviews.list` | `teamtailor.api.interviews.list` | `read` | List interviews. |
| `jobApplications.get` | `teamtailor.api.jobApplications.get` | `read` | Get a record from job applications. |
| `jobApplications.list` | `teamtailor.api.jobApplications.list` | `read` | List job applications. |
| `jobOffers.get` | `teamtailor.api.jobOffers.get` | `read` | Get a record from job offers. |
| `jobOffers.list` | `teamtailor.api.jobOffers.list` | `read` | List job offers. |
| `jobs.get` | `teamtailor.api.jobs.get` | `read` | Get a record from jobs. |
| `jobs.list` | `teamtailor.api.jobs.list` | `read` | List jobs. |
| `locations.get` | `teamtailor.api.locations.get` | `read` | Get a record from locations. |
| `locations.list` | `teamtailor.api.locations.list` | `read` | List locations. Filter by comma-separated division IDs or use null for the Main Company. |
| `regions.get` | `teamtailor.api.regions.get` | `read` | Get a record from regions. |
| `regions.list` | `teamtailor.api.regions.list` | `read` | List regions. |
| `rejectReasons.get` | `teamtailor.api.rejectReasons.get` | `read` | Get a record from reject reasons. |
| `rejectReasons.list` | `teamtailor.api.rejectReasons.list` | `read` | List reject reasons. |
| `requisitions.get` | `teamtailor.api.requisitions.get` | `read` | Get a record from requisitions. |
| `requisitions.list` | `teamtailor.api.requisitions.list` | `read` | List requisitions. |
| `roles.get` | `teamtailor.api.roles.get` | `read` | Get a record from roles. |
| `roles.list` | `teamtailor.api.roles.list` | `read` | List roles. |
| `stages.get` | `teamtailor.api.stages.get` | `read` | Get a record from stages. |
| `stages.list` | `teamtailor.api.stages.list` | `read` | List stages. |
| `stageTypes.get` | `teamtailor.api.stageTypes.get` | `read` | Get a record from stage types. |
| `stageTypes.list` | `teamtailor.api.stageTypes.list` | `read` | List stage types. |
| `teams.get` | `teamtailor.api.teams.get` | `read` | Get a record from teams. |
| `teams.list` | `teamtailor.api.teams.list` | `read` | List teams. |
| `todos.get` | `teamtailor.api.todos.get` | `read` | Get a record from todos. |
| `todos.list` | `teamtailor.api.todos.list` | `read` | List todos. |
| `users.get` | `teamtailor.api.users.get` | `read` | Get a record from users. |
| `users.list` | `teamtailor.api.users.list` | `read` | List users. Admin keys can filter by comma-separated division or location IDs. Use null for the Main Company or users without a location, respectively. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

In Teamtailor Settings → Integrations → [Webhooks](https://partner.teamtailor.com/company_webhooks/), add an HTTPS company webhook, select events and choose signature v2. Store the generated signature key with `keys.set_webhook_secret(secret)` on the matching account. Use a separate key per account. The deprecated ID-only v1 format and partner callbacks are excluded. Attributes are discarded. Check transparent_recruiting_visible_at before any rejection notice.

Use `events.companyEvent`. Receive company webhook event names and IDs for candidate, job and job_application create, update and destroy, plus audit_event.create.

Pass the original UTF-8 JSON string to `processWebhook` with an explicit tenantId (default for single tenancy). Bind the route to the account on your server. For multiple accounts pass accountId and accountRequired in SDK options. Reject duplicate signature headers before SDK normalization. Never log the input or the SDK request body. Consume only the verified after-hook data. The plugin allows five minutes of clock skew.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/teamtailor

## License

Apache-2.0
