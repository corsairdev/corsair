# @corsair-dev/hackerone

Review HackerOne program membership, report status, activity and reward history for your organization.

## Install

```bash
pnpm add @corsair-dev/hackerone
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `organizations.eligibilitySettings` | `hackerone.api.organizations.eligibilitySettings` | `read` | Get All Eligibility Settings |
| `organizations.eligibilitySettingsDetail` | `hackerone.api.organizations.eligibilitySettingsDetail` | `read` | Get Eligibility Setting |
| `organizations.groups` | `hackerone.api.organizations.groups` | `read` | Get All Groups |
| `organizations.groupsDetail` | `hackerone.api.organizations.groupsDetail` | `read` | Get Group |
| `organizations.inboxes` | `hackerone.api.organizations.inboxes` | `read` | Get All Inboxes |
| `organizations.list` | `hackerone.api.organizations.list` | `read` | Get Your Organizations |
| `organizations.members` | `hackerone.api.organizations.members` | `read` | Get All Members |
| `organizations.membersDetail` | `hackerone.api.organizations.membersDetail` | `read` | Get Member |
| `organizations.programs` | `hackerone.api.organizations.programs` | `read` | Get All Programs |
| `programs.allowedReporters` | `hackerone.api.programs.allowedReporters` | `read` | Get Allowed Reporters |
| `programs.bountyTable` | `hackerone.api.programs.bountyTable` | `read` | Get Bounty Table |
| `programs.campaigns` | `hackerone.api.programs.campaigns` | `read` | Get All Campaigns |
| `programs.commonResponses` | `hackerone.api.programs.commonResponses` | `read` | Get Common Responses |
| `programs.get` | `hackerone.api.programs.get` | `read` | Get Program |
| `programs.list` | `hackerone.api.programs.list` | `read` | Get Your Programs |
| `programs.members` | `hackerone.api.programs.members` | `read` | Get Program Members |
| `programs.reporters` | `hackerone.api.programs.reporters` | `read` | Get Reporters |
| `programs.swag` | `hackerone.api.programs.swag` | `read` | Get Awarded Swag |
| `programs.thanks` | `hackerone.api.programs.thanks` | `read` | Get Thanks to Hackers |
| `programs.triageReviews` | `hackerone.api.programs.triageReviews` | `read` | Get Triage Reviews |
| `reports.get` | `hackerone.api.reports.get` | `read` | Get Report |
| `reports.list` | `hackerone.api.reports.list` | `read` | Get All Reports |

## Auth

API token from HackerOne organization settings.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/hackerone

## License

Apache-2.0
