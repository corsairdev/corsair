# @corsair-dev/hackerrankwork

Manage HackerRank Work users, teams, tests, candidates, interviews, and questions.

## Install

```bash
pnpm add @corsair-dev/hackerrankwork
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `auditLogs.list` | `hackerrankwork.api.auditLogs.list` | `read` | List audit changes with offset pagination. Raw before and after values are omitted. |
| `auditLogs.listByCursor` | `hackerrankwork.api.auditLogs.listByCursor` | `read` | List audit changes with cursor pagination. Pass next_cursor from the previous page. Raw before and after values are omitted. |
| `candidates.search` | `hackerrankwork.api.candidates.search` | `read` | Searches candidates by name or email and returns accessible test attempt results for each matching candidate. Pagination is applied to candidate matches. |
| `interviews.create` | `hackerrankwork.api.interviews.create` | `destructive` | Create an interview. Enable send_email to notify the candidate and interviewers. |
| `interviews.delete` | `hackerrankwork.api.interviews.delete` | `destructive` | Permanently delete an interview. |
| `interviews.get` | `hackerrankwork.api.interviews.get` | `read` | Show interview. |
| `interviews.getTranscript` | `hackerrankwork.api.interviews.getTranscript` | `read` | Returns the transcript of your interview. |
| `interviews.list` | `hackerrankwork.api.interviews.list` | `read` | Returns the list of your interviews. |
| `interviews.listNotes` | `hackerrankwork.api.interviews.listNotes` | `read` | Returns the interviewer notes for an interview. Available only for interviews created in the new Interviews experience. Users who do not have permission to view interview reports only receive their own note. |
| `interviews.update` | `hackerrankwork.api.interviews.update` | `destructive` | Update an interview. Setting replace_interviewers replaces the existing list. Setting send_email sends invitations again. |
| `interviews.upsertNote` | `hackerrankwork.api.interviews.upsertNote` | `destructive` | Creates or updates the current user's interviewer note for the interview. Each interviewer has a single note per interview. Available only for interviews created in the new Interviews experience. |
| `interviewTemplates.addQuestions` | `hackerrankwork.api.interviewTemplates.addQuestions` | `write` | Adds multiple questions to an existing interview template. Requires write access to the interview template. Question IDs must be accessible to the current user. |
| `interviewTemplates.create` | `hackerrankwork.api.interviewTemplates.create` | `write` | Creates a new interview template. Requires CREATE_EDIT entitlement when flexible roles is enabled. Question IDs and skill unique IDs must be accessible to the current user. |
| `interviewTemplates.delete` | `hackerrankwork.api.interviewTemplates.delete` | `destructive` | Deletes an interview template. Only the template owner or company admins with explicit sharing enabled can delete a template. |
| `interviewTemplates.get` | `hackerrankwork.api.interviewTemplates.get` | `read` | Returns the details of a single interview template. |
| `interviewTemplates.list` | `hackerrankwork.api.interviewTemplates.list` | `read` | Returns the list of interview templates accessible to the user. |
| `interviewTemplates.removeQuestion` | `hackerrankwork.api.interviewTemplates.removeQuestion` | `destructive` | Removes a question from an existing interview template. Requires write access to the interview template. |
| `interviewTemplates.share` | `hackerrankwork.api.interviewTemplates.share` | `destructive` | Grants or updates sharing access to an interview template for one or more users, teams, or the company. Requires interview write permission on the template. |
| `interviewTemplates.unshare` | `hackerrankwork.api.interviewTemplates.unshare` | `destructive` | Revokes sharing access to an interview template for one or more users, teams, or the company. Requires interview write permission on the template. |
| `interviewTemplates.update` | `hackerrankwork.api.interviewTemplates.update` | `write` | Updates an existing interview template. Only the template owner, company admins with explicit sharing enabled, or users with explicit editor access can update. Only provided fields are updated; omitted fields remain unchanged. |
| `inviteTemplates.get` | `hackerrankwork.api.inviteTemplates.get` | `read` | Show invite template. |
| `inviteTemplates.list` | `hackerrankwork.api.inviteTemplates.list` | `read` | List all invite templates. |
| `memberships.add` | `hackerrankwork.api.memberships.add` | `destructive` | Add a user to a team. A license may unlock a locked user with recruiter, developer, or interviewer access. |
| `memberships.get` | `hackerrankwork.api.memberships.get` | `read` | Retrieve membership. |
| `memberships.list` | `hackerrankwork.api.memberships.list` | `read` | List all memberships. |
| `memberships.remove` | `hackerrankwork.api.memberships.remove` | `destructive` | Removes membership. |
| `questions.create` | `hackerrankwork.api.questions.create` | `write` | Create Question. |
| `questions.generateCodeStubs` | `hackerrankwork.api.questions.generateCodeStubs` | `write` | Generate language-specific code stubs for a coding or approximate question. |
| `questions.get` | `hackerrankwork.api.questions.get` | `read` | Show question. |
| `questions.list` | `hackerrankwork.api.questions.list` | `read` | List all questions. |
| `questions.update` | `hackerrankwork.api.questions.update` | `write` | Update question. |
| `questions.updateCodeStubs` | `hackerrankwork.api.questions.updateCodeStubs` | `write` | Replace the supplied language code stubs for a question. |
| `teams.create` | `hackerrankwork.api.teams.create` | `write` | Create team. |
| `teams.delete` | `hackerrankwork.api.teams.delete` | `destructive` | Deletes an empty team. |
| `teams.get` | `hackerrankwork.api.teams.get` | `read` | Retrieve team. |
| `teams.list` | `hackerrankwork.api.teams.list` | `read` | List all teams. |
| `teams.update` | `hackerrankwork.api.teams.update` | `destructive` | Update team. |
| `testCandidates.cancelInvite` | `hackerrankwork.api.testCandidates.cancelInvite` | `destructive` | Cancel an assessment invitation for a candidate. |
| `testCandidates.deleteReport` | `hackerrankwork.api.testCandidates.deleteReport` | `destructive` | Permanently delete the assessment report for a candidate. |
| `testCandidates.get` | `hackerrankwork.api.testCandidates.get` | `read` | Show candidate. |
| `testCandidates.invite` | `hackerrankwork.api.testCandidates.invite` | `destructive` | Create an assessment invitation for one candidate. Enable send_email to send it. A result callback requires webhook authentication. |
| `testCandidates.list` | `hackerrankwork.api.testCandidates.list` | `read` | List all candidates. |
| `testCandidates.search` | `hackerrankwork.api.testCandidates.search` | `read` | Search candidates. |
| `testCandidates.update` | `hackerrankwork.api.testCandidates.update` | `destructive` | Update one assessment invitation, including its application status or availability. A result callback requires webhook authentication. |
| `testCases.create` | `hackerrankwork.api.testCases.create` | `write` | Add testcase. |
| `testCases.delete` | `hackerrankwork.api.testCases.delete` | `destructive` | Delete testcase. |
| `testCases.deleteAll` | `hackerrankwork.api.testCases.deleteAll` | `destructive` | Permanently delete all test cases in a question. |
| `testCases.update` | `hackerrankwork.api.testCases.update` | `write` | Update testcase. |
| `tests.archive` | `hackerrankwork.api.tests.archive` | `destructive` | Archive an assessment. |
| `tests.create` | `hackerrankwork.api.tests.create` | `destructive` | Create an assessment. Setting draft to false publishes it. |
| `tests.delete` | `hackerrankwork.api.tests.delete` | `destructive` | Permanently delete an assessment. |
| `tests.get` | `hackerrankwork.api.tests.get` | `read` | Retrieve test. |
| `tests.list` | `hackerrankwork.api.tests.list` | `read` | List all tests. |
| `tests.listInviters` | `hackerrankwork.api.tests.listInviters` | `read` | List users who can invite candidates to the assessment. |
| `tests.update` | `hackerrankwork.api.tests.update` | `destructive` | Update an assessment. Changes can affect publication, candidate access, scoring or integrity controls. |
| `users.create` | `hackerrankwork.api.users.create` | `destructive` | Create a user and grant the supplied role and team access. Defaults to sending an activation email. |
| `users.get` | `hackerrankwork.api.users.get` | `read` | Retrieves the details of an existing user. You need only supply the unique customer identifier that was returned upon user creation. |
| `users.list` | `hackerrankwork.api.users.list` | `read` | Returns the list of your users. |
| `users.lock` | `hackerrankwork.api.users.lock` | `destructive` | Lock a user and remove them from all their teams. |
| `users.search` | `hackerrankwork.api.users.search` | `read` | Search users. |
| `users.update` | `hackerrankwork.api.users.update` | `destructive` | Updates the specified user by setting the values of the parameters passed. Any parameters not provided will be left unchanged. This request accepts mostly the same arguments as the user creation call. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/hackerrankwork

## License

Apache-2.0
