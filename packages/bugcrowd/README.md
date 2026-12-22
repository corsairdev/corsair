# @corsair-dev/bugcrowd

Triage Bugcrowd submissions, comment, issue rewards and manage targets, teams, engagements and program access.

## Install

```bash
pnpm add @corsair-dev/bugcrowd
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accessInvitations.create` | `bugcrowd.api.accessInvitations.create` | `destructive` | Create access invite. |
| `accessInvitations.delete` | `bugcrowd.api.accessInvitations.delete` | `destructive` | Delete an invitation. |
| `accessInvitations.list` | `bugcrowd.api.accessInvitations.list` | `read` | Index invitations. |
| `authenticationLogs.list` | `bugcrowd.api.authenticationLogs.list` | `read` | List authentication attempts and sign-in activity. |
| `authorizationLogs.list` | `bugcrowd.api.authorizationLogs.list` | `read` | List authorization decisions about access to Bugcrowd resources. |
| `claimTickets.create` | `bugcrowd.api.claimTickets.create` | `destructive` | Create a single-use link for a reporter to claim a submission. |
| `comments.create` | `bugcrowd.api.comments.create` | `destructive` | Create a comment. |
| `disclosureRequests.list` | `bugcrowd.api.disclosureRequests.list` | `read` | Index requests. |
| `engagementBriefs.get` | `bugcrowd.api.engagementBriefs.get` | `read` | Fetch engagement brief. |
| `engagements.get` | `bugcrowd.api.engagements.get` | `read` | Fetch engagement. |
| `engagements.list` | `bugcrowd.api.engagements.list` | `read` | Index engagements. |
| `engagements.listBriefs` | `bugcrowd.api.engagements.listBriefs` | `read` | Index engagement briefs. |
| `engagements.listTargets` | `bugcrowd.api.engagements.listTargets` | `read` | List engagement targets. |
| `monetaryRewards.create` | `bugcrowd.api.monetaryRewards.create` | `destructive` | Create reward. |
| `monetaryRewards.get` | `bugcrowd.api.monetaryRewards.get` | `read` | Fetch reward. |
| `monetaryRewards.update` | `bugcrowd.api.monetaryRewards.update` | `destructive` | Update reward. |
| `organizations.createProgramRole` | `bugcrowd.api.organizations.createProgramRole` | `destructive` | Create program role. |
| `organizations.deleteMember` | `bugcrowd.api.organizations.deleteMember` | `destructive` | Delete org member. |
| `organizations.deleteProgramRole` | `bugcrowd.api.organizations.deleteProgramRole` | `destructive` | Delete program role. |
| `organizations.get` | `bugcrowd.api.organizations.get` | `read` | Fetch organization. |
| `organizations.getMember` | `bugcrowd.api.organizations.getMember` | `read` | Fetch org Member. |
| `organizations.list` | `bugcrowd.api.organizations.list` | `read` | Index organizations. |
| `organizations.listMembers` | `bugcrowd.api.organizations.listMembers` | `read` | Index org Members. |
| `organizations.listProgramRoles` | `bugcrowd.api.organizations.listProgramRoles` | `read` | Index program roles. |
| `organizations.updateMemberRole` | `bugcrowd.api.organizations.updateMemberRole` | `destructive` | Update member role. |
| `programs.archiveTarget` | `bugcrowd.api.programs.archiveTarget` | `destructive` | Archive program target. |
| `programs.createTarget` | `bugcrowd.api.programs.createTarget` | `destructive` | Create program target. |
| `programs.get` | `bugcrowd.api.programs.get` | `read` | Fetch program. |
| `programs.list` | `bugcrowd.api.programs.list` | `read` | Index programs. |
| `programs.listTargets` | `bugcrowd.api.programs.listTargets` | `read` | List program targets. |
| `programs.unarchiveTarget` | `bugcrowd.api.programs.unarchiveTarget` | `destructive` | Unarchive program target. |
| `programs.updateTarget` | `bugcrowd.api.programs.updateTarget` | `destructive` | Update program target. |
| `submissions.create` | `bugcrowd.api.submissions.create` | `destructive` | Create submission. |
| `submissions.get` | `bugcrowd.api.submissions.get` | `read` | Fetch submission. |
| `submissions.list` | `bugcrowd.api.submissions.list` | `read` | Index submissions. |
| `submissions.listActivities` | `bugcrowd.api.submissions.listActivities` | `read` | Fetch Activities. |
| `submissions.listComments` | `bugcrowd.api.submissions.listComments` | `read` | Fetch comments. |
| `submissions.search` | `bugcrowd.api.submissions.search` | `read` | Search submissions. |
| `submissions.update` | `bugcrowd.api.submissions.update` | `destructive` | Update submission. |
| `targetGroups.create` | `bugcrowd.api.targetGroups.create` | `destructive` | Add a target group to the engagement, potentially changing the live scope. |
| `targetGroups.createTarget` | `bugcrowd.api.targetGroups.createTarget` | `destructive` | Add a target to a scope group that researchers may be using. |
| `targetGroups.delete` | `bugcrowd.api.targetGroups.delete` | `destructive` | Delete target group. |
| `targetGroups.deleteTarget` | `bugcrowd.api.targetGroups.deleteTarget` | `destructive` | Remove target from target group. |
| `targetGroups.update` | `bugcrowd.api.targetGroups.update` | `destructive` | Edit the scope of a target group on an engagement that may already be live. |
| `targetGroups.updateTarget` | `bugcrowd.api.targetGroups.updateTarget` | `destructive` | Change how an existing target is included in the engagement scope. |
| `targets.create` | `bugcrowd.api.targets.create` | `write` | Create organization target. |
| `targets.delete` | `bugcrowd.api.targets.delete` | `destructive` | Delete organization target. |
| `targets.get` | `bugcrowd.api.targets.get` | `read` | Show organization target. |
| `targets.list` | `bugcrowd.api.targets.list` | `read` | Index organization targets. |
| `targets.update` | `bugcrowd.api.targets.update` | `destructive` | Change a shared target. Existing engagement briefs may use the same record. |
| `teams.create` | `bugcrowd.api.teams.create` | `destructive` | Create team. |
| `teams.createMember` | `bugcrowd.api.teams.createMember` | `destructive` | Create team member. |
| `teams.createRole` | `bugcrowd.api.teams.createRole` | `destructive` | Create team role. |
| `teams.delete` | `bugcrowd.api.teams.delete` | `destructive` | Delete team. |
| `teams.deleteMember` | `bugcrowd.api.teams.deleteMember` | `destructive` | Delete team member. |
| `teams.deleteRole` | `bugcrowd.api.teams.deleteRole` | `destructive` | Delete team role. |
| `teams.get` | `bugcrowd.api.teams.get` | `read` | Fetch team. |
| `teams.getMember` | `bugcrowd.api.teams.getMember` | `read` | Fetch team member. |
| `teams.list` | `bugcrowd.api.teams.list` | `read` | Index teams. |
| `teams.listMembers` | `bugcrowd.api.teams.listMembers` | `read` | Index team members. |

## Auth

Token password from Bugcrowd API credentials.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/bugcrowd

## License

Apache-2.0
