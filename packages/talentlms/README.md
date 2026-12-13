# @corsair-dev/talentlms

Find courses, manage enrollments and skills, and check learning progress in TalentLMS.

## Install

```bash
pnpm add @corsair-dev/talentlms
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `branches.courses` | `talentlms.api.branches.courses` | `read` | List courses for a branch. |
| `branches.get` | `talentlms.api.branches.get` | `read` | Get one branch. |
| `branches.list` | `talentlms.api.branches.list` | `read` | List branches. |
| `branches.users` | `talentlms.api.branches.users` | `read` | List users for a branch. |
| `categories.courses` | `talentlms.api.categories.courses` | `read` | List courses for a category. |
| `categories.get` | `talentlms.api.categories.get` | `read` | Get one category. |
| `categories.list` | `talentlms.api.categories.list` | `read` | List categories. |
| `courseFields.list` | `talentlms.api.courseFields.list` | `read` | List course fields. |
| `courses.enroll` | `talentlms.api.courses.enroll` | `destructive` | Enroll a user in a course. This may notify the user. |
| `courses.get` | `talentlms.api.courses.get` | `read` | Get one course. |
| `courses.list` | `talentlms.api.courses.list` | `read` | List courses. |
| `courses.units` | `talentlms.api.courses.units` | `read` | List units for a course. |
| `courses.users` | `talentlms.api.courses.users` | `read` | List users for a course. |
| `groups.courses` | `talentlms.api.groups.courses` | `read` | List courses for a group. |
| `groups.create` | `talentlms.api.groups.create` | `write` | Create a group without a signup key. |
| `groups.get` | `talentlms.api.groups.get` | `read` | Get one group. |
| `groups.list` | `talentlms.api.groups.list` | `read` | List groups. |
| `groups.users` | `talentlms.api.groups.users` | `read` | List users for a group. |
| `learningPaths.enroll` | `talentlms.api.learningPaths.enroll` | `destructive` | Enroll a user in a learning path. This may notify the user. |
| `learningPaths.get` | `talentlms.api.learningPaths.get` | `read` | Get one learning path. |
| `learningPaths.list` | `talentlms.api.learningPaths.list` | `read` | List learning paths. |
| `portal.statistics` | `talentlms.api.portal.statistics` | `read` | Read portal totals. |
| `progress.course` | `talentlms.api.progress.course` | `read` | Read course progress and scores. |
| `progress.testResult` | `talentlms.api.progress.testResult` | `read` | Read unit progress and scores. |
| `progress.unit` | `talentlms.api.progress.unit` | `read` | Read unit progress and scores. |
| `skills.assign` | `talentlms.api.skills.assign` | `destructive` | Assign a skill to a user. |
| `skills.create` | `talentlms.api.skills.create` | `write` | Create a skill. |
| `skills.get` | `talentlms.api.skills.get` | `read` | Get one skill. |
| `skills.list` | `talentlms.api.skills.list` | `read` | List skills. |
| `skills.users` | `talentlms.api.skills.users` | `read` | List users for a skill. |
| `userFields.list` | `talentlms.api.userFields.list` | `read` | List user fields. |
| `users.branches` | `talentlms.api.users.branches` | `read` | List assigned branches. |
| `users.courses` | `talentlms.api.users.courses` | `read` | List assigned courses. |
| `users.get` | `talentlms.api.users.get` | `read` | Get one user. |
| `users.groups` | `talentlms.api.users.groups` | `read` | List assigned groups. |
| `users.list` | `talentlms.api.users.list` | `read` | List users. |
| `users.onlineStatus` | `talentlms.api.users.onlineStatus` | `read` | Check whether a user is online. |
| `users.skills` | `talentlms.api.users.skills` | `read` | List skills for a user. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/talentlms

## License

Apache-2.0
