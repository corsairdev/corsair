# @corsair-dev/jiraservicemanagement

Manage Jira Service Management Cloud requests, approvals, customers and organizations. Inspect queues, SLAs and knowledge articles.

## Install

```bash
pnpm add @corsair-dev/jiraservicemanagement
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `approvals.answer` | `jiraservicemanagement.api.approvals.answer` | `destructive` | Answer approval. Requires write:servicedesk-request. |
| `approvals.get` | `jiraservicemanagement.api.approvals.get` | `read` | Get approval by id. Requires read:servicedesk-request. |
| `approvals.list` | `jiraservicemanagement.api.approvals.list` | `read` | Get approvals. Requires read:servicedesk-request. |
| `attachments.add` | `jiraservicemanagement.api.attachments.add` | `destructive` | Create comment with attachment. Requires write:servicedesk-request. |
| `attachments.list` | `jiraservicemanagement.api.attachments.list` | `read` | Get attachments for request. Requires read:servicedesk-request. |
| `comments.create` | `jiraservicemanagement.api.comments.create` | `destructive` | Create request comment. Requires write:servicedesk-request. |
| `comments.get` | `jiraservicemanagement.api.comments.get` | `read` | Get request comment by id. Requires read:servicedesk-request. |
| `comments.list` | `jiraservicemanagement.api.comments.list` | `read` | Get request comments. Requires read:servicedesk-request. |
| `customers.add` | `jiraservicemanagement.api.customers.add` | `destructive` | Add customers. Requires manage:servicedesk-customer. |
| `customers.create` | `jiraservicemanagement.api.customers.create` | `destructive` | Create customer. Requires manage:servicedesk-customer. |
| `customers.invite` | `jiraservicemanagement.api.customers.invite` | `destructive` | Invite customer. Requires manage:servicedesk-customer. |
| `customers.list` | `jiraservicemanagement.api.customers.list` | `read` | Get customers. Requires manage:servicedesk-customer. |
| `customers.remove` | `jiraservicemanagement.api.customers.remove` | `destructive` | Remove customers. Requires manage:servicedesk-customer. |
| `desks.addOrganization` | `jiraservicemanagement.api.desks.addOrganization` | `destructive` | Add organization. Requires manage:servicedesk-customer. |
| `desks.get` | `jiraservicemanagement.api.desks.get` | `read` | Get service desk by id. Requires read:servicedesk-request. |
| `desks.list` | `jiraservicemanagement.api.desks.list` | `read` | Get service desks. Requires read:servicedesk-request. |
| `desks.organizations` | `jiraservicemanagement.api.desks.organizations` | `read` | Get organizations. Requires manage:servicedesk-customer. |
| `desks.removeOrganization` | `jiraservicemanagement.api.desks.removeOrganization` | `destructive` | Remove organization. Requires manage:servicedesk-customer. |
| `feedback.delete` | `jiraservicemanagement.api.feedback.delete` | `destructive` | Delete feedback. Requires write:servicedesk-request. |
| `feedback.get` | `jiraservicemanagement.api.feedback.get` | `read` | Get feedback. Requires read:servicedesk-request. |
| `feedback.submit` | `jiraservicemanagement.api.feedback.submit` | `destructive` | Post feedback. Requires write:servicedesk-request. |
| `knowledgeBase.search` | `jiraservicemanagement.api.knowledgeBase.search` | `read` | Get articles. Requires read:servicedesk-request. |
| `notifications.get` | `jiraservicemanagement.api.notifications.get` | `read` | Get subscription status. Requires read:servicedesk-request. |
| `notifications.subscribe` | `jiraservicemanagement.api.notifications.subscribe` | `write` | Subscribe. Requires write:servicedesk-request. |
| `notifications.unsubscribe` | `jiraservicemanagement.api.notifications.unsubscribe` | `write` | Unsubscribe. Requires write:servicedesk-request. |
| `organizations.addUsers` | `jiraservicemanagement.api.organizations.addUsers` | `destructive` | Add users to organization. Requires manage:servicedesk-customer. |
| `organizations.create` | `jiraservicemanagement.api.organizations.create` | `write` | Create organization. Requires manage:servicedesk-customer. |
| `organizations.delete` | `jiraservicemanagement.api.organizations.delete` | `destructive` | Delete organization. Requires manage:servicedesk-customer. |
| `organizations.deleteProperty` | `jiraservicemanagement.api.organizations.deleteProperty` | `destructive` | Delete property. Requires manage:servicedesk-customer. |
| `organizations.get` | `jiraservicemanagement.api.organizations.get` | `read` | Get organization. Requires manage:servicedesk-customer. |
| `organizations.list` | `jiraservicemanagement.api.organizations.list` | `read` | Get organizations. Requires manage:servicedesk-customer. |
| `organizations.property` | `jiraservicemanagement.api.organizations.property` | `read` | Get property. Requires manage:servicedesk-customer. |
| `organizations.propertyKeys` | `jiraservicemanagement.api.organizations.propertyKeys` | `read` | Get properties keys. Requires manage:servicedesk-customer. |
| `organizations.removeUsers` | `jiraservicemanagement.api.organizations.removeUsers` | `destructive` | Remove users from organization. Requires manage:servicedesk-customer. |
| `organizations.users` | `jiraservicemanagement.api.organizations.users` | `read` | Get users in organization. Requires manage:servicedesk-customer. |
| `participants.add` | `jiraservicemanagement.api.participants.add` | `destructive` | Add request participants. Requires write:servicedesk-request. |
| `participants.list` | `jiraservicemanagement.api.participants.list` | `read` | Get request participants. Requires read:servicedesk-request. |
| `participants.remove` | `jiraservicemanagement.api.participants.remove` | `destructive` | Remove request participants. Requires write:servicedesk-request. |
| `queues.get` | `jiraservicemanagement.api.queues.get` | `read` | Get queue. Requires read:jira-work. |
| `queues.issues` | `jiraservicemanagement.api.queues.issues` | `read` | Get issues in queue. Requires read:jira-work. |
| `queues.list` | `jiraservicemanagement.api.queues.list` | `read` | Get queues. Requires read:jira-work. |
| `requests.create` | `jiraservicemanagement.api.requests.create` | `destructive` | Create customer request. Requires write:servicedesk-request. |
| `requests.get` | `jiraservicemanagement.api.requests.get` | `read` | Get customer request by id or key. Requires read:servicedesk-request. |
| `requests.list` | `jiraservicemanagement.api.requests.list` | `read` | Get customer requests. Requires read:servicedesk-request. |
| `requests.statusHistory` | `jiraservicemanagement.api.requests.statusHistory` | `read` | Get customer request status. Requires read:servicedesk-request. |
| `requestTypes.fields` | `jiraservicemanagement.api.requestTypes.fields` | `read` | Get request type fields. Requires read:servicedesk-request. |
| `requestTypes.get` | `jiraservicemanagement.api.requestTypes.get` | `read` | Get request type by id. Requires read:servicedesk-request. |
| `requestTypes.groups` | `jiraservicemanagement.api.requestTypes.groups` | `read` | Get request type groups. Requires read:servicedesk-request. |
| `requestTypes.list` | `jiraservicemanagement.api.requestTypes.list` | `read` | Get request types. Requires read:servicedesk-request. |
| `requestTypes.search` | `jiraservicemanagement.api.requestTypes.search` | `read` | Get all request types. Requires read:servicedesk-request. |
| `sites.list` | `jiraservicemanagement.api.sites.list` | `read` | Find accessible cloud sites and their granted scopes before selecting a cloud ID. |
| `sla.get` | `jiraservicemanagement.api.sla.get` | `read` | Get sla information by id. Requires read:jira-work. |
| `sla.list` | `jiraservicemanagement.api.sla.list` | `read` | Get sla information. Requires read:jira-work. |
| `transitions.list` | `jiraservicemanagement.api.transitions.list` | `read` | Get customer transitions. Requires read:servicedesk-request. |
| `transitions.perform` | `jiraservicemanagement.api.transitions.perform` | `destructive` | Perform customer transition. Requires write:servicedesk-request. |

## Auth

Connect through Atlassian OAuth 2.0 and select the Jira Cloud site for the account.

## Webhooks

Handles 3 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/jiraservicemanagement

## License

Apache-2.0
