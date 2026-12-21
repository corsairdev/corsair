# @corsair-dev/bugcrowd

Triage Bugcrowd submissions, comment, issue rewards and manage targets, teams, engagements and program access.

## Install

```bash
pnpm add @corsair-dev/bugcrowd
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accessInvitations.createAccessInvitation` | `bugcrowd.api.accessInvitations.createAccessInvitation` | `destructive` | Create access invite |
| `accessInvitations.deleteAccessInvitation` | `bugcrowd.api.accessInvitations.deleteAccessInvitation` | `destructive` | Delete an invitation |
| `accessInvitations.listAccessInvitations` | `bugcrowd.api.accessInvitations.listAccessInvitations` | `read` | Index invitations |
| `authenticationLogs.list` | `bugcrowd.api.authenticationLogs.list` | `read` | Index auth logs |
| `authorizationLogs.list` | `bugcrowd.api.authorizationLogs.list` | `read` | Index auth logs |
| `comments.createComment` | `bugcrowd.api.comments.createComment` | `destructive` | Create a comment |
| `disclosureRequests.list` | `bugcrowd.api.disclosureRequests.list` | `read` | Index requests |
| `engagementBriefs.getEngagementBrief` | `bugcrowd.api.engagementBriefs.getEngagementBrief` | `read` | Fetch engagement brief |
| `engagements.get` | `bugcrowd.api.engagements.get` | `read` | Fetch engagement |
| `engagements.indexEngagementBriefs` | `bugcrowd.api.engagements.indexEngagementBriefs` | `read` | Index engagement briefs |
| `engagements.list` | `bugcrowd.api.engagements.list` | `read` | Index engagements |
| `engagements.listEngagementTargets` | `bugcrowd.api.engagements.listEngagementTargets` | `read` | List engagement targets |
| `monetaryRewards.createMonetaryReward` | `bugcrowd.api.monetaryRewards.createMonetaryReward` | `destructive` | Create reward |
| `monetaryRewards.get` | `bugcrowd.api.monetaryRewards.get` | `read` | Fetch reward |
| `monetaryRewards.updateMonetaryReward` | `bugcrowd.api.monetaryRewards.updateMonetaryReward` | `destructive` | Update reward |
| `organizations.createProgramRole` | `bugcrowd.api.organizations.createProgramRole` | `destructive` | Create program role |
| `organizations.deleteOrgMember` | `bugcrowd.api.organizations.deleteOrgMember` | `destructive` | Delete org member |
| `organizations.deleteProgramRole` | `bugcrowd.api.organizations.deleteProgramRole` | `destructive` | Delete program role |
| `organizations.get` | `bugcrowd.api.organizations.get` | `read` | Fetch organization |
| `organizations.getOrganizationMember` | `bugcrowd.api.organizations.getOrganizationMember` | `read` | Fetch org Member |
| `organizations.list` | `bugcrowd.api.organizations.list` | `read` | Index organizations |
| `organizations.listOrganizationMembers` | `bugcrowd.api.organizations.listOrganizationMembers` | `read` | Index org Members |
| `organizations.listProgramRoles` | `bugcrowd.api.organizations.listProgramRoles` | `read` | Index program roles |
| `organizations.updateOrganizationMemberRole` | `bugcrowd.api.organizations.updateOrganizationMemberRole` | `destructive` | Update member role |
| `programs.archiveProgramTarget` | `bugcrowd.api.programs.archiveProgramTarget` | `destructive` | Archive program target |
| `programs.createProgramTarget` | `bugcrowd.api.programs.createProgramTarget` | `destructive` | Create program target |
| `programs.get` | `bugcrowd.api.programs.get` | `read` | Fetch program |
| `programs.list` | `bugcrowd.api.programs.list` | `read` | Index programs |
| `programs.listProgramTargets` | `bugcrowd.api.programs.listProgramTargets` | `read` | List program targets |
| `programs.unarchiveProgramTarget` | `bugcrowd.api.programs.unarchiveProgramTarget` | `destructive` | Unarchive program target |
| `programs.updateProgramTarget` | `bugcrowd.api.programs.updateProgramTarget` | `destructive` | Update program target |
| `submissions.createSubmission` | `bugcrowd.api.submissions.createSubmission` | `destructive` | Create submission |
| `submissions.get` | `bugcrowd.api.submissions.get` | `read` | Fetch submission |
| `submissions.getSubActivities` | `bugcrowd.api.submissions.getSubActivities` | `read` | Fetch Activities |
| `submissions.getSubComments` | `bugcrowd.api.submissions.getSubComments` | `read` | Fetch comments |
| `submissions.list` | `bugcrowd.api.submissions.list` | `read` | Index submissions |
| `submissions.searchSubmissions` | `bugcrowd.api.submissions.searchSubmissions` | `read` | Search submissions |
| `submissions.updateSubmission` | `bugcrowd.api.submissions.updateSubmission` | `destructive` | Update submission |
| `targetGroups.createTargetGroup` | `bugcrowd.api.targetGroups.createTargetGroup` | `destructive` | Create target group |
| `targetGroups.createTargetGroupTarget` | `bugcrowd.api.targetGroups.createTargetGroupTarget` | `destructive` | Add target to target group |
| `targetGroups.deleteTargetGroup` | `bugcrowd.api.targetGroups.deleteTargetGroup` | `destructive` | Delete target group |
| `targetGroups.deleteTargetGroupTarget` | `bugcrowd.api.targetGroups.deleteTargetGroupTarget` | `destructive` | Remove target from target group |
| `targetGroups.updateTargetGroup` | `bugcrowd.api.targetGroups.updateTargetGroup` | `destructive` | Update target group |
| `targetGroups.updateTargetGroupTarget` | `bugcrowd.api.targetGroups.updateTargetGroupTarget` | `destructive` | Update target in target group |
| `targets.createTarget` | `bugcrowd.api.targets.createTarget` | `destructive` | Create organization target |
| `targets.deleteTarget` | `bugcrowd.api.targets.deleteTarget` | `destructive` | Delete organization target |
| `targets.getTarget` | `bugcrowd.api.targets.getTarget` | `read` | Show organization target |
| `targets.listTargets` | `bugcrowd.api.targets.listTargets` | `read` | Index organization targets |
| `targets.updateTarget` | `bugcrowd.api.targets.updateTarget` | `destructive` | Update organization target |
| `teams.createTeam` | `bugcrowd.api.teams.createTeam` | `destructive` | Create team |
| `teams.createTeamMember` | `bugcrowd.api.teams.createTeamMember` | `destructive` | Create team member |
| `teams.createTeamRole` | `bugcrowd.api.teams.createTeamRole` | `destructive` | Create team role |
| `teams.deleteTeam` | `bugcrowd.api.teams.deleteTeam` | `destructive` | Delete team |
| `teams.deleteTeamMember` | `bugcrowd.api.teams.deleteTeamMember` | `destructive` | Delete team member |
| `teams.deleteTeamRole` | `bugcrowd.api.teams.deleteTeamRole` | `destructive` | Delete team role |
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
