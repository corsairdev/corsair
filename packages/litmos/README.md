# @corsair-dev/litmos

Manage Litmos users, teams, training, and instructor-led sessions.

## Install

```bash
pnpm add @corsair-dev/litmos
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `courses.delete` | `litmos.api.courses.delete` | `destructive` | Delete a course in the connected Litmos account. |
| `courses.get` | `litmos.api.courses.get` | `read` | Get a course in the connected Litmos account. |
| `courses.getDetails` | `litmos.api.courses.getDetails` | `read` | Get course details in the connected Litmos account. |
| `courses.list` | `litmos.api.courses.list` | `read` | List courses in the connected Litmos account. |
| `courseUsers.list` | `litmos.api.courseUsers.list` | `read` | List users assigned to a course in the connected Litmos account. |
| `instructors.list` | `litmos.api.instructors.list` | `read` | List instructors in the connected Litmos account. |
| `instructors.listSessions` | `litmos.api.instructors.listSessions` | `read` | List instructor sessions in the connected Litmos account. |
| `learningPathCourses.list` | `litmos.api.learningPathCourses.list` | `read` | List the courses in a learning path in the connected Litmos account. |
| `learningPaths.delete` | `litmos.api.learningPaths.delete` | `destructive` | Delete a learning path in the connected Litmos account. |
| `learningPaths.get` | `litmos.api.learningPaths.get` | `read` | Get a learning path in the connected Litmos account. |
| `learningPaths.list` | `litmos.api.learningPaths.list` | `read` | List learning paths in the connected Litmos account. |
| `learningPathUsers.list` | `litmos.api.learningPathUsers.list` | `read` | List users assigned to a learning path in the connected Litmos account. |
| `modules.list` | `litmos.api.modules.list` | `read` | List course modules in the connected Litmos account. |
| `modules.listInstructorLed` | `litmos.api.modules.listInstructorLed` | `read` | List instructor-led modules in a course in the connected Litmos account. |
| `results.list` | `litmos.api.results.list` | `read` | List course results by date range in the connected Litmos account. |
| `sessions.get` | `litmos.api.sessions.get` | `read` | Get an instructor-led session in the connected Litmos account. |
| `sessions.listFuture` | `litmos.api.sessions.listFuture` | `read` | List future instructor-led sessions in the connected Litmos account. |
| `sessions.listPast` | `litmos.api.sessions.listPast` | `read` | List past instructor-led sessions in the connected Litmos account. |
| `sessionUsers.listAttendance` | `litmos.api.sessionUsers.listAttendance` | `read` | Get session attendance in the connected Litmos account. |
| `sessionUsers.register` | `litmos.api.sessionUsers.register` | `destructive` | Register a user for a session in the connected Litmos account. |
| `sessionUsers.unregister` | `litmos.api.sessionUsers.unregister` | `destructive` | Unregister a user from a session in the connected Litmos account. |
| `teamCourses.list` | `litmos.api.teamCourses.list` | `read` | List team courses in the connected Litmos account. |
| `teamLearningPaths.list` | `litmos.api.teamLearningPaths.list` | `read` | List team learning paths in the connected Litmos account. |
| `teams.create` | `litmos.api.teams.create` | `write` | Create a team in the connected Litmos account. |
| `teams.delete` | `litmos.api.teams.delete` | `destructive` | Delete a team in the connected Litmos account. |
| `teams.get` | `litmos.api.teams.get` | `read` | Get a team in the connected Litmos account. |
| `teams.list` | `litmos.api.teams.list` | `read` | List teams in the connected Litmos account. |
| `teams.listChildren` | `litmos.api.teams.listChildren` | `read` | List subteams in the connected Litmos account. |
| `teams.update` | `litmos.api.teams.update` | `write` | Update a team in the connected Litmos account. |
| `teamUsers.add` | `litmos.api.teamUsers.add` | `destructive` | Assign users to a team in the connected Litmos account. |
| `teamUsers.list` | `litmos.api.teamUsers.list` | `read` | List users assigned to a team in the connected Litmos account. |
| `teamUsers.remove` | `litmos.api.teamUsers.remove` | `destructive` | Remove a user from a team in the connected Litmos account. |
| `users.create` | `litmos.api.users.create` | `destructive` | Create a user in the connected Litmos account. |
| `users.get` | `litmos.api.users.get` | `read` | Get a user in the connected Litmos account. |
| `users.list` | `litmos.api.users.list` | `read` | List users in the connected Litmos account. |
| `users.listDetails` | `litmos.api.users.listDetails` | `read` | List user details in the connected Litmos account. |
| `users.listPage` | `litmos.api.users.listPage` | `read` | List users with paging metadata in the connected Litmos account. |
| `users.update` | `litmos.api.users.update` | `destructive` | Update a user in the connected Litmos account. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 6 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/litmos

## License

Apache-2.0
