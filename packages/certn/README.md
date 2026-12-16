# @corsair-dev/certn

Manage CertnCentric background screening cases, packages, teams, and status events.

## Install

```bash
pnpm add @corsair-dev/certn
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `certn.api.account.get` | `read` | Get the connected Certn account and its primary data region. |
| `auditEvents.list` | `certn.api.auditEvents.list` | `read` | Read audit events after lastProcessedEventId. Save the last event ID to resume. |
| `cases.cancel` | `certn.api.cases.cancel` | `destructive` | Cancel a screening case. Checks already in progress may have incurred charges. |
| `cases.generateReport` | `certn.api.cases.generateReport` | `write` | Generate a case report and return its report file ID. Track progress with reports.getStatus. |
| `cases.get` | `certn.api.cases.get` | `read` | Get a screening case by its ID, including decisions, check status and billing metadata. Raw input and result claims are omitted. |
| `cases.list` | `certn.api.cases.list` | `read` | List screening cases and check status. Filter by group, applicant email, tag, check type or time window. |
| `cases.order` | `certn.api.cases.order` | `destructive` | Order billable checks for one applicant. Send an invitation with send_invite_email, or supply the claims and documented applicant consents required for a quickscreen. Use versioned check types from the Certn check reference. |
| `cases.orderPackage` | `certn.api.cases.orderPackage` | `destructive` | Order a billable screening package for one applicant using a package ID from packages.list. Certn handles the invitation. |
| `cases.respondToCheck` | `certn.api.cases.respondToCheck` | `destructive` | Submit the documented UK manual identity verification response to a check requiring client action. Use the case and check IDs from cases.get or the webhook. |
| `cases.setDecision` | `certn.api.cases.setDecision` | `destructive` | Record a screening decision on a case. Supply the decision already made by your organization. |
| `events.list` | `certn.api.events.list` | `read` | Read case and check events. Pass lastProcessedEventId to continue after a saved event. |
| `files.get` | `certn.api.files.get` | `read` | Get file metadata by ID. |
| `files.list` | `certn.api.files.list` | `read` | List uploaded file metadata and file IDs. |
| `groups.create` | `certn.api.groups.create` | `destructive` | Create a group, optionally under a parent group. |
| `groups.deactivate` | `certn.api.groups.deactivate` | `destructive` | Deactivate a group, changing its availability for future orders. |
| `groups.get` | `certn.api.groups.get` | `read` | Get a group and its account settings. |
| `groups.list` | `certn.api.groups.list` | `read` | List account groups and filter by ID, parent, name or activity. |
| `groups.listBundles` | `certn.api.groups.listBundles` | `read` | List screening bundles available to a group. |
| `invoices.get` | `certn.api.invoices.get` | `read` | Read one invoice using an ID from invoices.list. |
| `invoices.list` | `certn.api.invoices.list` | `read` | List invoices and filter by billing profile, issue date or status. |
| `legacyCases.get` | `certn.api.legacyCases.get` | `read` | Get status and metadata for one imported screening case. |
| `legacyCases.list` | `certn.api.legacyCases.list` | `read` | Find imported screening cases in CertnCentric with filters and pagination. |
| `packages.activate` | `certn.api.packages.activate` | `destructive` | Make a screening package available for future orders. |
| `packages.create` | `certn.api.packages.create` | `destructive` | Create a screening package from defined checks, bundles and tags. Applicant-pay changes who is billed when that package is ordered. |
| `packages.deactivate` | `certn.api.packages.deactivate` | `destructive` | Disable a screening package for future orders. |
| `packages.list` | `certn.api.packages.list` | `read` | List screening packages and filter by activity or permissible purpose. |
| `questionnaires.list` | `certn.api.questionnaires.list` | `read` | List the available questionnaire templates. |
| `reports.getStatus` | `certn.api.reports.getStatus` | `read` | Read the status of a generated report using case_report_file_id. View completed reports in Certn. |
| `tags.create` | `certn.api.tags.create` | `write` | Create a case tag. |
| `tags.list` | `certn.api.tags.list` | `read` | List case tags and filter by ID or name. |
| `templates.listCredentialVerifications` | `certn.api.templates.listCredentialVerifications` | `read` | List credential verification templates for screening orders. |
| `templates.listCreditReports` | `certn.api.templates.listCreditReports` | `read` | List credit report templates for screening orders. |
| `templates.listCriminalRecords` | `certn.api.templates.listCriminalRecords` | `read` | List criminal record templates for screening orders. |
| `templates.listEmploymentVerifications` | `certn.api.templates.listEmploymentVerifications` | `read` | List employment verification templates for screening orders. |
| `templates.listReferences` | `certn.api.templates.listReferences` | `read` | List reference check templates for screening orders. |
| `users.create` | `certn.api.users.create` | `destructive` | Create a user or attach an existing user to account groups. Certn sends an invitation by default. |
| `users.get` | `certn.api.users.get` | `read` | Get a Certn user and their account role. |
| `users.list` | `certn.api.users.list` | `read` | List Certn users and filter by role, email, group or activity. |
| `users.update` | `certn.api.users.update` | `destructive` | Update a user’s sign-in address, role, group access or activation. Groups replace the existing memberships when supplied. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/certn

## License

Apache-2.0
