# @corsair-dev/workfront

Adobe Workfront plugin for Corsair: projects, tasks, issues, approvals, hours, documents and reports.

## Install

```bash
pnpm add @corsair-dev/workfront
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accessRequests.grant` | `workfront.api.accessRequests.grant` | `destructive` | Give the access somebody asked for. |
| `accessRequests.ignore` | `workfront.api.accessRequests.ignore` | `destructive` | Turn down a request for access. |
| `accessRequests.list` | `workfront.api.accessRequests.list` | `read` | List requests for access to records. |
| `approvalProcesses.get` | `workfront.api.approvalProcesses.get` | `read` | Read one approval process. fields approvalPaths:approvalSteps:* shows who approves what. |
| `approvalProcesses.list` | `workfront.api.approvalProcesses.list` | `read` | Find approval processes. |
| `approvals.list` | `workfront.api.approvals.list` | `read` | List approvals that wait, for everybody. {"approverID":"..."} narrows it down to a person. |
| `approvals.listMine` | `workfront.api.approvals.listMine` | `read` | List what waits for your approval. objectType narrows it down. You are the connected account here. With a server-to-server credential that is a technical account (techacct) and not a person. For a person, take approvals.list with approverID. |
| `assignments.create` | `workfront.api.assignments.create` | `destructive` | Create an assignment. It adds one person, role or team, and keeps the others. Workfront tells them, by email too. |
| `assignments.delete` | `workfront.api.assignments.delete` | `destructive` | Delete an assignment. The task or issue stays. It cannot be undone. |
| `assignments.get` | `workfront.api.assignments.get` | `read` | Read one assignment. |
| `assignments.list` | `workfront.api.assignments.list` | `read` | Find assignments: who works on which task or issue. |
| `assignments.update` | `workfront.api.assignments.update` | `destructive` | Change an assignment. Fields you leave out stay. |
| `baselines.create` | `workfront.api.baselines.create` | `write` | Create a baseline. It keeps the dates, work and costs of a project as they are now, to compare later. |
| `baselines.list` | `workfront.api.baselines.list` | `read` | Find baselines: snapshots of a project. |
| `comments.create` | `workfront.api.comments.create` | `destructive` | Create a comment. People who follow the record see it, and Workfront can email them. It stands there in your name. You are the connected account here. With a server-to-server credential that is a technical account (techacct) and not a person. |
| `comments.delete` | `workfront.api.comments.delete` | `destructive` | Delete a comment. It cannot be undone. |
| `comments.get` | `workfront.api.comments.get` | `read` | Read one comment. |
| `comments.like` | `workfront.api.comments.like` | `write` | Like a comment, in your name. |
| `comments.list` | `workfront.api.comments.list` | `read` | Find comments and updates on projects, tasks, issues and other records. For one record: {"objID":"...","noteObjCode":"TASK"}, with fields noteText, owner:name and entryDate. |
| `comments.unlike` | `workfront.api.comments.unlike` | `write` | Take back your like of a comment. |
| `comments.update` | `workfront.api.comments.update` | `destructive` | Change a comment. Fields you leave out stay. |
| `companies.create` | `workfront.api.companies.create` | `write` | Create a company. |
| `companies.get` | `workfront.api.companies.get` | `read` | Read one company. |
| `companies.list` | `workfront.api.companies.list` | `read` | Find companies. |
| `companies.update` | `workfront.api.companies.update` | `destructive` | Change a company. Fields you leave out stay. |
| `customFields.get` | `workfront.api.customFields.get` | `read` | Read one custom field. fields parameterOptions:* lists the choices. |
| `customFields.list` | `workfront.api.customFields.list` | `read` | Find custom fields with type and choices. In filters, fields and custom they are written DE: and their name. |
| `customForms.attach` | `workfront.api.customForms.attach` | `destructive` | Put custom forms on a record. Forms it has stay. |
| `customForms.detach` | `workfront.api.customForms.detach` | `destructive` | Take custom forms off a record. What people filled in can be lost. |
| `customForms.get` | `workfront.api.customForms.get` | `read` | Read one custom form. fields categoryParameters:parameter:* lists its fields. |
| `customForms.list` | `workfront.api.customForms.list` | `read` | Find custom forms. catObjCode says for what: PROJ, TASK, OPTASK and so on. |
| `documentFolders.create` | `workfront.api.documentFolders.create` | `write` | Create a document folder. |
| `documentFolders.delete` | `workfront.api.documentFolders.delete` | `destructive` | Delete a document folder. Move the documents in it first. An admin can restore it from the recycle bin for 30 days. |
| `documentFolders.get` | `workfront.api.documentFolders.get` | `read` | Read one document folder. |
| `documentFolders.list` | `workfront.api.documentFolders.list` | `read` | Find document folders. |
| `documentFolders.update` | `workfront.api.documentFolders.update` | `destructive` | Change a document folder. Fields you leave out stay. |
| `documents.addVersion` | `workfront.api.documents.addVersion` | `destructive` | Make an uploaded file the current version of a document. Older versions stay. |
| `documents.checkIn` | `workfront.api.documents.checkIn` | `destructive` | Unlock documents. |
| `documents.checkOut` | `workfront.api.documents.checkOut` | `destructive` | Lock documents while you work on them. Nobody else can add a version until documents.checkIn. |
| `documents.create` | `workfront.api.documents.create` | `write` | Put an uploaded file on a project, task, issue or other record as a new document. |
| `documents.delete` | `workfront.api.documents.delete` | `destructive` | Delete a document. All its versions go with it. An admin can restore it from the recycle bin for 30 days. |
| `documents.get` | `workfront.api.documents.get` | `read` | Read one document. |
| `documents.list` | `workfront.api.documents.list` | `read` | Find documents. Those of one record: {"docObjCode":"TASK","objID":"..."}. |
| `documents.listVersions` | `workfront.api.documents.listVersions` | `read` | List versions of documents, such as {"documentID":"..."} with fields fileName, version, docSize and entryDate. |
| `documents.moveToFolder` | `workfront.api.documents.moveToFolder` | `destructive` | Move documents into a folder of the same record. |
| `documents.update` | `workfront.api.documents.update` | `destructive` | Change a document. Fields you leave out stay. For a new file use documents.addVersion. |
| `documents.uploadFile` | `workfront.api.documents.uploadFile` | `write` | Upload a file, up to 25 MB, from an https link or as base64. Nobody sees it yet: pass the handle to documents.create or documents.addVersion. When the answer gets lost, upload it again. A link is read anew each time, so its file can have changed since. |
| `expenses.create` | `workfront.api.expenses.create` | `write` | Create an expense. It counts for the costs of the project. |
| `expenses.delete` | `workfront.api.expenses.delete` | `destructive` | Delete an expense. The costs of the project change. It cannot be undone. |
| `expenses.get` | `workfront.api.expenses.get` | `read` | Read one expense. |
| `expenses.list` | `workfront.api.expenses.list` | `read` | Find expenses. |
| `expenses.listTypes` | `workfront.api.expenses.listTypes` | `read` | List the types of expense with their IDs. |
| `expenses.summarize` | `workfront.api.expenses.summarize` | `read` | Add up expenses in groups, without reading each one. |
| `expenses.update` | `workfront.api.expenses.update` | `destructive` | Change an expense. Fields you leave out stay. |
| `followers.add` | `workfront.api.followers.add` | `destructive` | Let people follow a record. Workfront tells them about each change. |
| `followers.list` | `workfront.api.followers.list` | `read` | List the people who follow a record. |
| `followers.remove` | `workfront.api.followers.remove` | `destructive` | Stop people from following a record. |
| `groups.get` | `workfront.api.groups.get` | `read` | Read one group. |
| `groups.list` | `workfront.api.groups.list` | `read` | Find groups: departments and other units. |
| `history.list` | `workfront.api.history.list` | `read` | List comments and changes on a record together, newest first. |
| `history.listChanges` | `workfront.api.history.listChanges` | `read` | List changes of fields: who changed what from which value to which. {"objID":"...","objObjCode":"PROJ"} shows one record. |
| `hours.approve` | `workfront.api.hours.approve` | `destructive` | Approve an hour entry. It can then be billed. |
| `hours.count` | `workfront.api.hours.count` | `read` | Count logged hours that match, without reading them. |
| `hours.create` | `workfront.api.hours.create` | `write` | Create an hour entry. It goes into costs and into the timesheet of the person in ownerID. Find that person with users.list. |
| `hours.delete` | `workfront.api.hours.delete` | `destructive` | Delete an hour entry. Costs and timesheets change with it. It cannot be undone. |
| `hours.get` | `workfront.api.hours.get` | `read` | Read one hour entry. |
| `hours.list` | `workfront.api.hours.list` | `read` | Find logged hours. |
| `hours.listTypes` | `workfront.api.hours.listTypes` | `read` | List the types of hours with their IDs. |
| `hours.summarize` | `workfront.api.hours.summarize` | `read` | Add up logged hours in groups, without reading each one. |
| `hours.unapprove` | `workfront.api.hours.unapprove` | `destructive` | Take back the approval of an hour entry, with a reason. |
| `hours.update` | `workfront.api.hours.update` | `destructive` | Change an hour entry. Fields you leave out stay. Costs and timesheets change with it. |
| `issues.acceptWork` | `workfront.api.issues.acceptWork` | `destructive` | Say that you work on an issue, in your name. You are the connected account here. With a server-to-server credential that is a technical account (techacct) and not a person. |
| `issues.approve` | `workfront.api.issues.approve` | `destructive` | Approve the step of an issue that waits for you, in your name. The next people are asked, or its status changes. You are the connected account here. With a server-to-server credential that is a technical account (techacct) and not a person. |
| `issues.assign` | `workfront.api.issues.assign` | `destructive` | Assign an issue to people, job roles or a team. It can replace the assignments it has, and Workfront tells the people. assignments.create adds one. |
| `issues.convertToProject` | `workfront.api.issues.convertToProject` | `destructive` | Turn an issue into a project, with a template if you name one. Expect the issue to be deleted by this, with an approval on it: Adobe keeps it only when somebody chooses so in Workfront. |
| `issues.convertToTask` | `workfront.api.issues.convertToTask` | `destructive` | Turn an issue into a task. Expect the issue to be deleted by this, with an approval on it: Adobe keeps it only when somebody chooses so in Workfront. |
| `issues.copy` | `workfront.api.issues.copy` | `write` | Copy an issue, to another project if you name one. Adobe does not say whether people who are assigned in the copy get an email. |
| `issues.count` | `workfront.api.issues.count` | `read` | Count issues and requests that match, without reading them. |
| `issues.create` | `workfront.api.issues.create` | `destructive` | Create an issue. Workfront emails the person it is assigned to, and the members of a team it goes to. In a request queue it is a request: queueTopicID then sends it to the right people. |
| `issues.delete` | `workfront.api.issues.delete` | `destructive` | Delete an issue. With hours logged on it, a setting of your admin has to allow it. An admin can restore it from the recycle bin for 30 days. |
| `issues.get` | `workfront.api.issues.get` | `read` | Read one issue. |
| `issues.list` | `workfront.api.issues.list` | `read` | Find issues and requests. |
| `issues.markDone` | `workfront.api.issues.markDone` | `destructive` | Mark your part of an issue as done, in your name. When everybody is done its status becomes complete. You are the connected account here. With a server-to-server credential that is a technical account (techacct) and not a person. |
| `issues.markNotDone` | `workfront.api.issues.markNotDone` | `destructive` | Take back that a part of an issue is done. |
| `issues.move` | `workfront.api.issues.move` | `destructive` | Move an issue to another project. Its queue and status can change there. |
| `issues.recallApproval` | `workfront.api.issues.recallApproval` | `destructive` | Take back a request for approval of an issue. Its status goes back to the one before. |
| `issues.reject` | `workfront.api.issues.reject` | `destructive` | Reject an issue that waits for you, in your name. Its status goes back. You are the connected account here. With a server-to-server credential that is a technical account (techacct) and not a person. |
| `issues.replyToAssignment` | `workfront.api.issues.replyToAssignment` | `destructive` | Answer an assignment with a note and the day you can finish, in your name. You are the connected account here. With a server-to-server credential that is a technical account (techacct) and not a person. |
| `issues.share` | `workfront.api.issues.share` | `destructive` | Give somebody access to an issue. Everybody else keeps theirs. |
| `issues.unassign` | `workfront.api.issues.unassign` | `destructive` | Take a person off an issue. |
| `issues.unshare` | `workfront.api.issues.unshare` | `destructive` | Take the access to an issue from somebody. Access they have through a record above it stays. |
| `issues.update` | `workfront.api.issues.update` | `destructive` | Change an issue. Fields you leave out stay. |
| `iterations.addIssues` | `workfront.api.iterations.addIssues` | `destructive` | Move issues into an iteration of a team. |
| `iterations.addStories` | `workfront.api.iterations.addStories` | `destructive` | Move tasks into an iteration of a team. |
| `iterations.create` | `workfront.api.iterations.create` | `write` | Create an iteration. |
| `iterations.delete` | `workfront.api.iterations.delete` | `destructive` | Delete an iteration. Its stories go back to the backlog. The tasks and issues stay on their projects. It cannot be undone. |
| `iterations.get` | `workfront.api.iterations.get` | `read` | Read one iteration. |
| `iterations.list` | `workfront.api.iterations.list` | `read` | Find iterations (sprints) of agile teams. |
| `iterations.update` | `workfront.api.iterations.update` | `destructive` | Change an iteration. Fields you leave out stay. |
| `jobRoles.get` | `workfront.api.jobRoles.get` | `read` | Read one job role. |
| `jobRoles.list` | `workfront.api.jobRoles.list` | `read` | Find job roles. |
| `milestonePaths.get` | `workfront.api.milestonePaths.get` | `read` | Read one milestone path. fields milestones:* lists its milestones. |
| `milestonePaths.list` | `workfront.api.milestonePaths.list` | `read` | Find milestone paths. |
| `myWork.list` | `workfront.api.myWork.list` | `read` | List the tasks and issues that are assigned to you. You are the connected account here. With a server-to-server credential that is a technical account (techacct) and not a person. An empty list says nothing about a person then. For a person take tasks.list and issues.list with assignedToID and actualCompletionDate_Mod isnull, with the ID from users.list. People can also set that date by hand. To be sure, leave that filter out and go by status: statuses.listTasks and statuses.listIssues name them. |
| `myWork.listDone` | `workfront.api.myWork.listDone` | `read` | List what you finished. You are the connected account here. With a server-to-server credential that is a technical account (techacct) and not a person. An empty list says nothing about a person then. For a person take tasks.list and issues.list with assignedToID and actualCompletionDate_Mod notnull, with the ID from users.list. People can also set that date by hand. To be sure, leave that filter out and go by status: statuses.listTasks and statuses.listIssues name them. |
| `myWork.listRequests` | `workfront.api.myWork.listRequests` | `read` | List the open requests you handed in. You are the connected account here. With a server-to-server credential that is a technical account (techacct) and not a person. An empty list says nothing about a person then. For a person take issues.list with enteredByID, or submittedByID, and actualCompletionDate_Mod isnull, with the ID from users.list. People can also set that date by hand. To be sure, leave that filter out and go by status: statuses.listTasks and statuses.listIssues name them. |
| `myWork.listTeamRequests` | `workfront.api.myWork.listTeamRequests` | `read` | List the tasks and issues that wait for somebody in your teams. You are the connected account here. With a server-to-server credential that is a technical account (techacct) and not a person. For a team take tasks.list and issues.list with teamID, and the ID from teams.list. assignedToID_Mod isnull leaves out what somebody has already, and actualCompletionDate_Mod isnull what is finished. People can also set that date by hand. To be sure, leave that filter out and go by status: statuses.listTasks and statuses.listIssues name them. |
| `portfolios.create` | `workfront.api.portfolios.create` | `write` | Create a portfolio. |
| `portfolios.delete` | `workfront.api.portfolios.delete` | `destructive` | Delete a portfolio. Its programs are deleted too. Its projects stay. isActive false hides it from new projects and keeps the history. It cannot be undone. |
| `portfolios.get` | `workfront.api.portfolios.get` | `read` | Read one portfolio. |
| `portfolios.list` | `workfront.api.portfolios.list` | `read` | Find portfolios. |
| `portfolios.update` | `workfront.api.portfolios.update` | `destructive` | Change a portfolio. Fields you leave out stay. |
| `programs.create` | `workfront.api.programs.create` | `write` | Create a program. |
| `programs.delete` | `workfront.api.programs.delete` | `destructive` | Delete a program. Its projects stay and move directly under the portfolio. It cannot be undone. |
| `programs.get` | `workfront.api.programs.get` | `read` | Read one program. |
| `programs.list` | `workfront.api.programs.list` | `read` | Find programs. |
| `programs.update` | `workfront.api.programs.update` | `destructive` | Change a program. Fields you leave out stay. |
| `projects.approve` | `workfront.api.projects.approve` | `destructive` | Approve the step of a project that waits for you, in your name. The next people are asked, or its status changes. You are the connected account here. With a server-to-server credential that is a technical account (techacct) and not a person. |
| `projects.attachTemplate` | `workfront.api.projects.attachTemplate` | `destructive` | Add the tasks of a template to a project. There is no undo: added tasks have to be deleted one by one. |
| `projects.copy` | `workfront.api.projects.copy` | `write` | Copy a project under a new name, with its tasks. Adobe does not say whether people who are assigned in the copy get an email. |
| `projects.count` | `workfront.api.projects.count` | `read` | Count projects that match, without reading them. |
| `projects.create` | `workfront.api.projects.create` | `write` | Create a project. It starts in planning (PLN), so nobody is told about their tasks yet: projects.update with status CUR starts it. templateID builds it from a template with all its tasks. |
| `projects.delete` | `workfront.api.projects.delete` | `destructive` | Delete a project. Its tasks and issues go with it. Status CPL or DED takes it off everybody and keeps the data. An admin can restore it from the recycle bin for 30 days. |
| `projects.get` | `workfront.api.projects.get` | `read` | Read one project. fields tasks:name lists its tasks, accessRules:* who may see it. |
| `projects.list` | `workfront.api.projects.list` | `read` | Find projects. Add fields such as percentComplete, plannedCompletionDate, owner:name or progressStatus (LT late, BH behind, RK at risk, ON on time). |
| `projects.recalculateFinance` | `workfront.api.projects.recalculateFinance` | `destructive` | Work out the costs and revenue of a project again from its hours, rates and expenses. |
| `projects.recalculateTimeline` | `workfront.api.projects.recalculateTimeline` | `destructive` | Work out all dates of a project again from its tasks and their order. Dates of tasks can move. |
| `projects.recallApproval` | `workfront.api.projects.recallApproval` | `destructive` | Take back a request for approval of a project. Its status goes back to the one before. |
| `projects.reject` | `workfront.api.projects.reject` | `destructive` | Reject a project that waits for you, in your name. Its status goes back. You are the connected account here. With a server-to-server credential that is a technical account (techacct) and not a person. |
| `projects.share` | `workfront.api.projects.share` | `destructive` | Give somebody access to a project. Everybody else keeps theirs. |
| `projects.unshare` | `workfront.api.projects.unshare` | `destructive` | Take the access to a project from somebody. Access they have through a record above it stays. |
| `projects.update` | `workfront.api.projects.update` | `destructive` | Change a project. Fields you leave out stay. Status CUR starts the work: people are told about their assignments, some of them by email. CPL closes it. |
| `reports.get` | `workfront.api.reports.get` | `read` | Read one saved report. |
| `reports.list` | `workfront.api.reports.list` | `read` | Find saved reports. uiObjCode says what they are about. The rows are not here: search the records themselves. |
| `requestQueues.get` | `workfront.api.requestQueues.get` | `read` | Read one request queue. |
| `requestQueues.list` | `workfront.api.requestQueues.list` | `read` | List the request queues you can hand in requests to. Each one is a project: its ID goes into projectID of issues.create. |
| `requestQueues.listTopics` | `workfront.api.requestQueues.listTopics` | `read` | List the topics of a request queue, such as {"queueDefID":"..."}. The ID of one goes into queueTopicID of issues.create. |
| `risks.create` | `workfront.api.risks.create` | `write` | Create a risk. |
| `risks.delete` | `workfront.api.risks.delete` | `destructive` | Delete a risk. It cannot be undone. |
| `risks.get` | `workfront.api.risks.get` | `read` | Read one risk. |
| `risks.list` | `workfront.api.risks.list` | `read` | Find risks of projects. |
| `risks.update` | `workfront.api.risks.update` | `destructive` | Change a risk. Fields you leave out stay. |
| `schedules.get` | `workfront.api.schedules.get` | `read` | Read one schedule. |
| `schedules.list` | `workfront.api.schedules.list` | `read` | Find schedules: working hours and days off. |
| `statuses.listIssues` | `workfront.api.statuses.listIssues` | `read` | List the statuses an issue can have, also the ones your admin added. value is what the API takes, label what people see. |
| `statuses.listProjects` | `workfront.api.statuses.listProjects` | `read` | List the statuses a project can have, also the ones your admin added. value is what the API takes, label what people see. |
| `statuses.listTasks` | `workfront.api.statuses.listTasks` | `read` | List the statuses a task can have, also the ones your admin added. value is what the API takes, label what people see. |
| `tasks.acceptWork` | `workfront.api.tasks.acceptWork` | `destructive` | Say that you work on a task, in your name. You are the connected account here. With a server-to-server credential that is a technical account (techacct) and not a person. |
| `tasks.approve` | `workfront.api.tasks.approve` | `destructive` | Approve the step of a task that waits for you, in your name. The next people are asked, or its status changes. You are the connected account here. With a server-to-server credential that is a technical account (techacct) and not a person. |
| `tasks.assign` | `workfront.api.tasks.assign` | `destructive` | Assign a task to people, job roles or a team. It can replace the assignments it has, and Workfront tells the people. assignments.create adds one. |
| `tasks.copyMany` | `workfront.api.tasks.copyMany` | `write` | Copy tasks into a project, up to 100. Adobe does not say whether people who are assigned in the copy get an email. |
| `tasks.count` | `workfront.api.tasks.count` | `read` | Count tasks that match, without reading them. |
| `tasks.create` | `workfront.api.tasks.create` | `destructive` | Create a task. Workfront emails the person it is assigned to when the project is current, and everybody in its approval process is asked to approve. |
| `tasks.delete` | `workfront.api.tasks.delete` | `destructive` | Delete a task. The tasks below it go with it. With hours logged on it, a setting of your admin has to allow it. An admin can restore it from the recycle bin for 30 days. |
| `tasks.get` | `workfront.api.tasks.get` | `read` | Read one task. |
| `tasks.list` | `workfront.api.tasks.list` | `read` | Find tasks. Your open ones: {"assignedToID":"$$USER.ID","status":"CPL","status_Mod":"ne"}. |
| `tasks.markDone` | `workfront.api.tasks.markDone` | `destructive` | Mark your part of a task as done, in your name. When everybody is done its status becomes complete. You are the connected account here. With a server-to-server credential that is a technical account (techacct) and not a person. |
| `tasks.markNotDone` | `workfront.api.tasks.markNotDone` | `destructive` | Take back that a part of a task is done. |
| `tasks.move` | `workfront.api.tasks.move` | `destructive` | Move a task to another project or under another task. What is not allowed there, such as its approval, can be lost. |
| `tasks.recallApproval` | `workfront.api.tasks.recallApproval` | `destructive` | Take back a request for approval of a task. Its status goes back to the one before. |
| `tasks.reject` | `workfront.api.tasks.reject` | `destructive` | Reject a task that waits for you, in your name. Its status goes back. You are the connected account here. With a server-to-server credential that is a technical account (techacct) and not a person. |
| `tasks.replyToAssignment` | `workfront.api.tasks.replyToAssignment` | `destructive` | Answer an assignment with a note and the day you can finish, in your name. You are the connected account here. With a server-to-server credential that is a technical account (techacct) and not a person. |
| `tasks.share` | `workfront.api.tasks.share` | `destructive` | Give somebody access to a task. Everybody else keeps theirs. |
| `tasks.summarize` | `workfront.api.tasks.summarize` | `read` | Add up numbers of tasks in groups, without reading each one. |
| `tasks.unassign` | `workfront.api.tasks.unassign` | `destructive` | Take a person off a task. |
| `tasks.unshare` | `workfront.api.tasks.unshare` | `destructive` | Take the access to a task from somebody. Access they have through a record above it stays. |
| `tasks.update` | `workfront.api.tasks.update` | `destructive` | Change a task. Fields you leave out stay. Dates of tasks that wait for this one can move. tasks.move puts it into another project. |
| `teams.create` | `workfront.api.teams.create` | `write` | Create a team. |
| `teams.delete` | `workfront.api.teams.delete` | `destructive` | Delete a team. The people stay. It cannot be undone. |
| `teams.get` | `workfront.api.teams.get` | `read` | Read one team. fields teamMembers:user:name lists who is in it. |
| `teams.list` | `workfront.api.teams.list` | `read` | Find teams. |
| `teams.update` | `workfront.api.teams.update` | `destructive` | Change a team. Fields you leave out stay. |
| `templates.get` | `workfront.api.templates.get` | `read` | Read one project template. fields templateTasks:* lists its tasks. |
| `templates.list` | `workfront.api.templates.list` | `read` | Find project templates. |
| `timesheets.get` | `workfront.api.timesheets.get` | `read` | Read one timesheet. fields hours:* lists the entries in it. |
| `timesheets.list` | `workfront.api.timesheets.list` | `read` | Find timesheets. |
| `timesheets.update` | `workfront.api.timesheets.update` | `destructive` | Change a timesheet. Fields you leave out stay. S hands it in for approval, C closes it, R sends it back. |
| `users.get` | `workfront.api.users.get` | `read` | Read one person. |
| `users.getMe` | `workfront.api.users.getMe` | `read` | Read who you are in Workfront: the person or the technical account of this connection. |
| `users.list` | `workfront.api.users.list` | `read` | Find people. By name, email (emailAddr), team, role or company. Fields such as title, homeTeam:name, role:name and isActive. |
| `users.update` | `workfront.api.users.update` | `destructive` | Change a person. Fields you leave out stay. isActive false takes their access away and keeps their work. Names, emails and licenses are changed in the Adobe Admin Console. |

## Auth

Auth: API key, OAuth 2.0, Managed OAuth (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/workfront

## License

Apache-2.0
