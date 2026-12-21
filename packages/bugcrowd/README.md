# @corsair-dev/bugcrowd

Read Bugcrowd program, submission, organization, team and reward records and receive signed notifications.

## Install

```bash
pnpm add @corsair-dev/bugcrowd
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `authenticationLogs.list` | `bugcrowd.api.authenticationLogs.list` | `read` | Index auth logs |
| `authorizationLogs.list` | `bugcrowd.api.authorizationLogs.list` | `read` | Index auth logs |
| `disclosureRequests.list` | `bugcrowd.api.disclosureRequests.list` | `read` | Index requests |
| `engagements.get` | `bugcrowd.api.engagements.get` | `read` | Fetch engagement |
| `engagements.list` | `bugcrowd.api.engagements.list` | `read` | Index engagements |
| `monetaryRewards.get` | `bugcrowd.api.monetaryRewards.get` | `read` | Fetch reward |
| `organizations.get` | `bugcrowd.api.organizations.get` | `read` | Fetch organization |
| `organizations.getOrganizationMember` | `bugcrowd.api.organizations.getOrganizationMember` | `read` | Fetch org Member |
| `organizations.list` | `bugcrowd.api.organizations.list` | `read` | Index organizations |
| `organizations.listOrganizationMembers` | `bugcrowd.api.organizations.listOrganizationMembers` | `read` | Index org Members |
| `organizations.listProgramRoles` | `bugcrowd.api.organizations.listProgramRoles` | `read` | Index program roles |
| `programs.get` | `bugcrowd.api.programs.get` | `read` | Fetch program |
| `programs.list` | `bugcrowd.api.programs.list` | `read` | Index programs |
| `submissions.get` | `bugcrowd.api.submissions.get` | `read` | Fetch submission |
| `submissions.getSubActivities` | `bugcrowd.api.submissions.getSubActivities` | `read` | Fetch Activities |
| `submissions.getSubComments` | `bugcrowd.api.submissions.getSubComments` | `read` | Fetch comments |
| `submissions.list` | `bugcrowd.api.submissions.list` | `read` | Index submissions |
| `teams.get` | `bugcrowd.api.teams.get` | `read` | Fetch team |
| `teams.getTeamMember` | `bugcrowd.api.teams.getTeamMember` | `read` | Fetch team member |
| `teams.list` | `bugcrowd.api.teams.list` | `read` | Index teams |
| `teams.listTeamMembers` | `bugcrowd.api.teams.listTeamMembers` | `read` | Index team members |

## Auth

Token password from Bugcrowd API credentials.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/bugcrowd

## License

Apache-2.0
