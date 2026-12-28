import type { Route } from '../transport';

// https://developers.awork.com
export const routes = {
	'users.me': {
		method: 'GET',
		path: '/me',
		riskLevel: 'read',
		description:
			'Get the user behind the connection, with the workspace. With an API key that is the API user the key belongs to, not a person.',
	},
	'users.list': {
		method: 'GET',
		path: '/users',
		query: ['showArchived', 'page', 'pageSize', 'filterby', 'orderby'],
		riskLevel: 'read',
		description:
			'List the people of the workspace with contact details, position and teams. API users are in it too. Without the right to see others, awork gives only your own record.',
	},
	'users.get': {
		method: 'GET',
		path: '/users/{userId}',
		riskLevel: 'read',
		description: 'Get one person with contact details, position and teams.',
	},
	'users.getWorkload': {
		method: 'GET',
		path: '/users/workload',
		query: [
			'userIds',
			'intervalStart',
			'intervalEnd',
			'roughPlanningFrom',
			'timezone',
			'ignoreCalendarEvents',
		],
		comma: ['userIds'],
		riskLevel: 'read',
		description:
			'Get how busy people are on each day of a period: planned time and what is left, in seconds. It counts working hours, absences, planned tasks and calendar events.',
	},
	'teams.list': {
		method: 'GET',
		path: '/teams',
		query: [
			'includeUserIds',
			'includeProjectIds',
			'page',
			'pageSize',
			'filterby',
			'orderby',
		],
		riskLevel: 'read',
		description:
			'List the teams, and on request who is in them and which projects they have.',
	},
	'absences.list': {
		method: 'GET',
		path: '/absences',
		query: ['page', 'pageSize', 'filterby', 'orderby'],
		riskLevel: 'read',
		description:
			'List when people are away, such as on holiday. The reason can be private. Without the right to see others, awork gives only your own.',
	},
	'projects.list': {
		method: 'GET',
		path: '/projects',
		query: ['page', 'pageSize', 'filterby', 'orderby'],
		riskLevel: 'read',
		description:
			'List the projects you can see, with client, status, members, budget and progress. Times are in seconds.',
	},
	'projects.create': {
		method: 'POST',
		path: '/projects',
		body: 'json',
		riskLevel: 'write',
		description:
			'Make a project without tasks. You become its creator, others are added with projects.addMember.',
	},
	'projects.createFromTemplate': {
		method: 'POST',
		path: '/projects',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Make a project from a template, with its tasks. A template can put people on tasks, and they can get a notification. It can also bring automations, which can email people.',
	},
	'projects.get': {
		method: 'GET',
		path: '/projects/{projectId}',
		riskLevel: 'read',
		description:
			'Get one project with client, status, members, budget and progress. Times are in seconds.',
	},
	'projects.update': {
		method: 'PUT',
		path: '/projects/{projectId}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change details of a project. What you leave out stays. null clears a value. The time budget of a retainer project comes from its retainers and cannot be set here. A new description can clear the document that people write together. A change made in awork at the same moment can be lost, such as who may see the project. Automations of the project can start, and they can email people or assign tasks.',
	},
	'projects.setStatus': {
		method: 'POST',
		path: '/projects/{projectId}/changestatus',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Give a project another status. When it goes from not started to in progress, awork tells everybody who has a task in it, all at once. A new status can also add tasks and notify the members, as the workspace is set up. Automations of the project can start, and they can email people or assign tasks.',
	},
	'projects.delete': {
		method: 'POST',
		path: '/projects/{projectId}/delete',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a project with its tasks. Tracked time stays without a project, or is deleted too.',
	},
	'projects.listStatuses': {
		method: 'GET',
		path: '/projects/{projectId}/projectstatuses',
		query: ['page', 'pageSize', 'filterby', 'orderby'],
		riskLevel: 'read',
		description: 'List the statuses a project can have.',
	},
	'projects.listTaskStatuses': {
		method: 'GET',
		path: '/projects/{projectId}/taskstatuses',
		query: ['page', 'pageSize', 'filterby', 'orderby'],
		riskLevel: 'read',
		description:
			'List the statuses the tasks of a project can have, which are the columns of its board.',
	},
	'projects.listMembers': {
		method: 'GET',
		path: '/projects/{projectId}/members',
		riskLevel: 'read',
		description:
			'List the people in a project with their role and who is responsible.',
	},
	'projects.addMember': {
		method: 'POST',
		path: '/projects/{projectId}/addprojectmember',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Add a person to a project with a role, which gives them access to it. Automations of the project can start, and they can email people or assign tasks.',
	},
	'projects.updateMember': {
		method: 'POST',
		path: '/projects/{projectId}/updateprojectmember',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change the role of a person in a project, or who is responsible for it. The role decides what they may do.',
	},
	'projects.removeMember': {
		method: 'POST',
		path: '/projects/{projectId}/removeprojectmember',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		description: 'Take a person out of a project. They can lose access to it.',
	},
	'projects.listTags': {
		method: 'GET',
		path: '/projects/{projectId}/tags',
		query: ['page', 'pageSize', 'filterby', 'orderby'],
		riskLevel: 'read',
		description: 'List the tags of a project.',
	},
	'projects.addTags': {
		method: 'POST',
		path: '/projects/{projectId}/addtags',
		body: 'json',
		whole: true,
		riskLevel: 'write',
		description:
			'Add tags to a project. A tag that does not exist yet is made. The other tags stay. Automations of the project can start, and they can email people or assign tasks.',
	},
	'projects.removeTags': {
		method: 'POST',
		path: '/projects/{projectId}/deletetags',
		body: 'json',
		empty: true,
		whole: true,
		riskLevel: 'destructive',
		description:
			'Take tags off a project. Automations of the project can start, and they can email people or assign tasks.',
	},
	'projects.setCustomFields': {
		method: 'POST',
		path: '/projects/{projectId}/setcustomfields',
		body: 'json',
		empty: true,
		whole: true,
		riskLevel: 'destructive',
		description:
			'Set custom fields of a project. The earlier value of each field you give is replaced, other fields stay. customFields.list shows the fields with their kind and choices.',
	},
	'projects.listComments': {
		method: 'GET',
		path: '/projects/{projectId}/comments',
		query: ['page', 'pageSize', 'filterby', 'orderby'],
		riskLevel: 'read',
		description: 'List the comments on a project.',
	},
	'projects.addComment': {
		method: 'POST',
		path: '/projects/{projectId}/comments',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Write a comment on a project. The people who follow it can get a notification, and so do those it mentions. ~[project] and ~[workspace] in the text notify everyone there. Automations of the project can start, and they can email people or assign tasks.',
	},
	'projects.updateComment': {
		method: 'PUT',
		path: '/projects/{projectId}/comments/{commentId}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change the text of a comment on a project. New mentions can notify people. What you leave out stays.',
	},
	'projects.deleteComment': {
		method: 'DELETE',
		path: '/projects/{projectId}/comments/{commentId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a comment on a project, with the answers to it.',
	},
	'projects.listFiles': {
		method: 'GET',
		path: '/projects/{projectId}/files',
		query: ['page', 'pageSize', 'filterby', 'orderby'],
		riskLevel: 'read',
		description:
			'List the files of a project. Get the content with files.download.',
	},
	'projects.uploadFile': {
		method: 'POST',
		path: '/projects/{projectId}/files',
		body: 'multipart',
		files: ['file'],
		riskLevel: 'write',
		description:
			'Add a file to a project. Everyone who can see the project can open it.',
	},
	'projects.deleteFile': {
		method: 'DELETE',
		path: '/projects/{projectId}/files/{fileId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a file of a project with all its versions.',
	},
	'projectTypes.list': {
		method: 'GET',
		path: '/projecttypes',
		query: ['showArchived', 'page', 'pageSize', 'filterby', 'orderby'],
		riskLevel: 'read',
		description: 'List the kinds of project, for projectTypeId.',
	},
	'projectRoles.list': {
		method: 'GET',
		path: '/projectroles',
		query: ['includeMembers', 'page', 'pageSize', 'filterby', 'orderby'],
		riskLevel: 'read',
		description:
			'List the roles people can have in a project, for projectRoleId.',
	},
	'projectTemplates.list': {
		method: 'GET',
		path: '/projecttemplates',
		query: ['page', 'pageSize', 'filterby', 'orderby'],
		riskLevel: 'read',
		description: 'List the templates for new projects.',
	},
	'typesOfWork.list': {
		method: 'GET',
		path: '/typeofwork',
		query: ['showArchived', 'page', 'pageSize', 'filterby', 'orderby'],
		riskLevel: 'read',
		description:
			'List the types of work. Every time entry and task needs one, for typeOfWorkId.',
	},
	'customFields.list': {
		method: 'GET',
		path: '/customfielddefinitions',
		query: ['includeLinkedProjectIds'],
		riskLevel: 'read',
		description:
			'List the custom fields of projects and tasks with their kind and choices.',
	},
	'milestones.list': {
		method: 'GET',
		path: '/projects/{projectId}/milestones',
		riskLevel: 'read',
		description: 'List the milestones of a project.',
	},
	'milestones.create': {
		method: 'POST',
		path: '/projectmilestones',
		body: 'json',
		riskLevel: 'write',
		description: 'Add a milestone to a project.',
	},
	'milestones.update': {
		method: 'PUT',
		path: '/projectmilestones/{projectMilestoneId}',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Change a milestone. What you leave out stays.',
	},
	'milestones.delete': {
		method: 'DELETE',
		path: '/projectmilestones/{projectMilestoneId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a milestone. The tasks of the project stay.',
	},
	'taskLists.list': {
		method: 'GET',
		path: '/projects/{projectId}/tasklists',
		query: ['showArchived', 'page', 'pageSize', 'filterby', 'orderby'],
		riskLevel: 'read',
		description: 'List the task lists of a project.',
	},
	'taskLists.create': {
		method: 'POST',
		path: '/projects/{projectId}/tasklists',
		body: 'json',
		riskLevel: 'write',
		description: 'Add an empty task list to a project.',
	},
	'taskLists.get': {
		method: 'GET',
		path: '/projects/{projectId}/tasklists/{taskListId}',
		riskLevel: 'read',
		description: 'Get one task list.',
	},
	'taskLists.update': {
		method: 'PUT',
		path: '/projects/{projectId}/tasklists/{taskListId}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change the name, planned time or visibility of a task list. What you leave out stays.',
	},
	'taskLists.archive': {
		method: 'POST',
		path: '/projects/{projectId}/tasklists/{taskListId}/setarchived',
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Archive a task list, which can no longer be edited then. openTasks says what happens to its tasks that are not done. delete removes them for good and needs deleteTimeTrackings. taskLists.restore brings the list back, but not deleted tasks. Automations of the project can start, and they can email people or assign tasks.',
	},
	'taskLists.restore': {
		method: 'POST',
		path: '/projects/{projectId}/tasklists/{taskListId}/setarchived',
		whole: true,
		body: 'json',
		riskLevel: 'destructive',
		description: 'Bring an archived task list back.',
	},
	'taskLists.delete': {
		method: 'POST',
		path: '/projects/{projectId}/tasklists/{taskListId}/delete',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a task list. Its tasks stay in the project unless deleteTasks is true, which needs deleteTimes too.',
	},
	'taskLists.addTasks': {
		method: 'POST',
		path: '/projects/{projectId}/tasklists/{taskListId}/addtasks',
		body: 'json',
		whole: true,
		riskLevel: 'write',
		description:
			'Put tasks on a task list of their project. They stay on other lists too. Automations of the project can start, and they can email people or assign the task.',
	},
	'taskLists.removeTasks': {
		method: 'POST',
		path: '/projects/{projectId}/tasklists/{taskListId}/removetasks',
		body: 'json',
		empty: true,
		whole: true,
		riskLevel: 'destructive',
		description: 'Take tasks off a task list. The tasks stay in the project.',
	},
	'tasks.list': {
		method: 'GET',
		path: '/me/projecttasks',
		query: ['page', 'pageSize', 'filterby', 'orderby'],
		riskLevel: 'read',
		description:
			'List tasks of all projects you can see. Narrow it with filterby. Times are in seconds. Without the right to see the planning of a project, awork gives only tasks assigned to you.',
	},
	'tasks.listByProject': {
		method: 'GET',
		path: '/projects/{projectId}/projecttasks',
		query: ['page', 'pageSize', 'filterby', 'orderby'],
		riskLevel: 'read',
		description: 'List the tasks of one project.',
	},
	'tasks.listByUser': {
		method: 'GET',
		path: '/users/{userId}/assignedtasks',
		query: [
			'inProgress',
			'assignedOnFrom',
			'assignedOnTo',
			'page',
			'pageSize',
			'filterby',
			'orderby',
		],
		riskLevel: 'read',
		description: 'List the project tasks assigned to one person.',
	},
	'tasks.listPrivate': {
		method: 'GET',
		path: '/me/privatetasks',
		query: ['page', 'pageSize', 'filterby', 'orderby'],
		riskLevel: 'read',
		description: 'List your own private tasks, which belong to no project.',
	},
	'tasks.get': {
		method: 'GET',
		path: '/tasks/{taskId}',
		riskLevel: 'read',
		description:
			'Get one task with status, people, dates, planned and tracked time in seconds, lists and custom fields.',
	},
	'tasks.update': {
		method: 'PUT',
		path: '/tasks/{taskId}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change a task. What you leave out stays. null clears a value. The status, the people, the tags and the custom fields have operations of their own. Automations of the project can start, and they can email people or assign the task.',
	},
	'tasks.getByKey': {
		method: 'GET',
		path: '/tasks/key/{taskIdentifier}',
		riskLevel: 'read',
		description: 'Get one task by its short key, such as WEB-42.',
	},
	'tasks.create': {
		method: 'POST',
		path: '/tasks',
		body: 'json',
		riskLevel: 'write',
		description:
			'Make a task in a project, or a private task when projectId is left out. Give people the task with tasks.setAssignees. Automations of the project can start, and they can email people or assign the task.',
	},
	'tasks.copy': {
		method: 'POST',
		path: '/tasks/{taskId}/copy',
		riskLevel: 'destructive',
		description:
			'Copy a task with its subtasks. Comments, files and history are not copied. awork does not say whether people on the task are told about the copy. Automations of the project can start, and they can email people or assign the task.',
	},
	'tasks.delete': {
		method: 'POST',
		path: '/tasks/delete',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete tasks. Tracked time stays without a task, or is deleted too.',
	},
	'tasks.setStatus': {
		method: 'POST',
		path: '/tasks/changestatuses',
		body: 'json',
		empty: true,
		whole: true,
		riskLevel: 'destructive',
		description:
			'Give tasks another status, such as done. People who follow them can get a notification. The tasks have to be in the project the status belongs to. Automations of the project can start, and they can email people or assign the task.',
	},
	'tasks.setAssignees': {
		method: 'POST',
		path: '/tasks/{taskId}/setassignees',
		body: 'json',
		empty: true,
		whole: true,
		riskLevel: 'destructive',
		description:
			'Set who works on a task. The list replaces the people on it now, and people who are added can get a notification. In a project that has not started, they are told when it starts. An empty list leaves nobody on it. Automations of the project can start, and they can email people or assign the task.',
	},
	'tasks.listTags': {
		method: 'GET',
		path: '/tasks/{taskId}/tags',
		query: ['page', 'pageSize', 'filterby', 'orderby'],
		riskLevel: 'read',
		description: 'List the tags of a task.',
	},
	'tasks.addTags': {
		method: 'POST',
		path: '/tasks/{taskId}/addtags',
		body: 'json',
		whole: true,
		riskLevel: 'write',
		description:
			'Add tags to a task. A tag that does not exist yet is made. The other tags stay. Automations of the project can start, and they can email people or assign the task.',
	},
	'tasks.removeTags': {
		method: 'POST',
		path: '/tasks/{taskId}/deletetags',
		body: 'json',
		empty: true,
		whole: true,
		riskLevel: 'destructive',
		description:
			'Take tags off a task. Automations of the project can start, and they can email people or assign the task.',
	},
	'tasks.setCustomFields': {
		method: 'POST',
		path: '/tasks/{taskId}/setcustomfields',
		body: 'json',
		empty: true,
		whole: true,
		riskLevel: 'destructive',
		description:
			'Set custom fields of a task. The earlier value of each field you give is replaced, other fields stay. customFields.list shows the fields with their kind and choices.',
	},
	'tasks.listChecklist': {
		method: 'GET',
		path: '/tasks/{taskId}/checklistitems',
		riskLevel: 'read',
		description: 'List the checklist of a task.',
	},
	'tasks.addChecklistItem': {
		method: 'POST',
		path: '/tasks/{taskId}/checklistitems',
		body: 'json',
		riskLevel: 'write',
		description:
			'Add an item to the checklist of a task. With isDone true, automations of the project can start, and they can email people or assign the task.',
	},
	'tasks.updateChecklistItem': {
		method: 'PUT',
		path: '/tasks/{taskId}/checklistitems/{checklistItemId}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Tick off an item of a checklist, or change its text or place. What you leave out stays. Automations of the project can start, and they can email people or assign the task.',
	},
	'tasks.deleteChecklistItem': {
		method: 'DELETE',
		path: '/tasks/{taskId}/checklistitems/{checklistItemId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an item from the checklist of a task.',
	},
	'tasks.listDependencies': {
		method: 'GET',
		path: '/tasks/{taskId}/taskdependencies',
		riskLevel: 'read',
		description: 'List which tasks have to come before and after a task.',
	},
	'tasks.addDependency': {
		method: 'POST',
		path: '/taskdependencies',
		body: 'json',
		riskLevel: 'write',
		description:
			'Say that one task comes before another one. Automations of the project can start, and they can email people or assign the task.',
	},
	'tasks.removeDependency': {
		method: 'DELETE',
		path: '/taskdependencies/{taskDependencyId}',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Undo that one task comes before another one. Both tasks stay.',
	},
	'tasks.listComments': {
		method: 'GET',
		path: '/tasks/{taskId}/comments',
		query: ['page', 'pageSize', 'filterby', 'orderby'],
		riskLevel: 'read',
		description: 'List the comments on a task.',
	},
	'tasks.addComment': {
		method: 'POST',
		path: '/tasks/{taskId}/comments',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Write a comment on a task. The people who follow it can get a notification, and so do those it mentions. ~[task] and ~[workspace] in the text notify everyone there. Automations of the project can start, and they can email people or assign the task.',
	},
	'tasks.updateComment': {
		method: 'PUT',
		path: '/tasks/{taskId}/comments/{commentId}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change the text of a comment on a task. New mentions can notify people. What you leave out stays.',
	},
	'tasks.deleteComment': {
		method: 'DELETE',
		path: '/tasks/{taskId}/comments/{commentId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a comment on a task, with the answers to it.',
	},
	'tasks.listFiles': {
		method: 'GET',
		path: '/tasks/{taskId}/files',
		query: ['page', 'pageSize', 'filterby', 'orderby'],
		riskLevel: 'read',
		description:
			'List the files of a task. Get the content with files.download.',
	},
	'tasks.uploadFile': {
		method: 'POST',
		path: '/tasks/{taskId}/files',
		body: 'multipart',
		files: ['file'],
		riskLevel: 'write',
		description:
			'Add a file to a task. Everyone who can see the task can open it.',
	},
	'tasks.deleteFile': {
		method: 'DELETE',
		path: '/tasks/{taskId}/files/{fileId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a file of a task with all its versions.',
	},
	'files.download': {
		method: 'GET',
		path: '/files/{fileId}/download',
		reply: 'file',
		accept: '*/*',
		riskLevel: 'read',
		description: 'Get the newest version of a file.',
	},
	'files.getPdf': {
		method: 'GET',
		path: '/files/{fileId}/pdf',
		reply: 'file',
		accept: '*/*',
		riskLevel: 'read',
		description:
			'Get the newest version of a file as PDF, such as of a Word document. awork refuses kinds of file it cannot turn into a PDF.',
	},
	'timeEntries.list': {
		method: 'GET',
		path: '/timeentries',
		query: ['page', 'pageSize', 'filterby', 'orderby'],
		riskLevel: 'read',
		description:
			'List tracked time with person, project, task, start, end and duration in seconds. Without the right to see others, awork gives only your own.',
	},
	'timeEntries.create': {
		method: 'POST',
		path: '/timeentries',
		body: 'json',
		riskLevel: 'write',
		description:
			"Record time that was worked. Give start with either end or duration. For a timer that runs now, use timer.start. With an API key the locks for closed projects and past days don't apply. Automations of the project can start, and they can email people or assign the task.",
	},
	'timeEntries.get': {
		method: 'GET',
		path: '/timeentries/{timeEntryId}',
		riskLevel: 'read',
		description: 'Get one time entry.',
	},
	'timeEntries.update': {
		method: 'PUT',
		path: '/timeentries/{timeEntryId}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			"Change a time entry. What you leave out stays. A new start on its own moves the entry and keeps its length. If the entry has breaks, give start and end, not duration. While a timer runs, only its start can change. With an API key the locks for closed projects and past days don't apply. An invoiced entry (isBilled) changes too, the invoice doesn't: a new time, project or isBillable then needs isBilled as well. Automations of the project can start, and they can email people or assign the task.",
	},
	'timeEntries.delete': {
		method: 'DELETE',
		path: '/timeentries/{timeEntryId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete a time entry. With an API key the locks for closed projects and past days don't apply. An invoiced entry (isBilled) is deleted too, the invoice doesn't change.",
	},
	'timeEntries.setBilled': {
		method: 'POST',
		path: '/timeentries/batch/setIsBilled',
		body: 'json',
		mixed: true,
		riskLevel: 'destructive',
		description:
			'Mark time entries as invoiced or not invoiced. awork changes all of them or none.',
	},
	'timeEntries.setBillable': {
		method: 'POST',
		path: '/timeentries/batch/setIsBillable',
		body: 'json',
		mixed: true,
		riskLevel: 'destructive',
		description:
			"Say whether the client pays for time entries. awork changes all of them or none. An invoiced entry (isBilled) changes too, the invoice doesn't.",
	},
	'timer.getLast': {
		method: 'GET',
		path: '/users/{userId}/timeentries/last',
		empty: true,
		riskLevel: 'read',
		description:
			'Get the time entry a person started last. Without an end it is a timer that runs or is paused. null means that there is none.',
	},
	'timer.start': {
		method: 'POST',
		path: '/users/{userId}/timetracking/start',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Start the timer of a person. A timer that runs or is paused is stopped first. Another person than yourself needs admin rights. Automations of the project can start, and they can email people or assign the task.',
	},
	'timer.stop': {
		method: 'POST',
		path: '/users/{userId}/timetracking/stop',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Stop the timer of a person, which saves the time. null means that no timer was running. Automations of the project can start, and they can email people or assign the task.',
	},
	'timer.pause': {
		method: 'POST',
		path: '/users/{userId}/timetracking/pause',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Pause the timer of a person. null means that no timer was running.',
	},
	'timer.resume': {
		method: 'POST',
		path: '/users/{userId}/timetracking/resume',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Go on with the paused timer of a person. null means that there is none.',
	},
	'companies.list': {
		method: 'GET',
		path: '/companies',
		query: ['page', 'pageSize', 'filterby', 'orderby'],
		riskLevel: 'read',
		description:
			'List the companies, which are the clients of projects, with contact details and number of projects.',
	},
	'companies.create': {
		method: 'POST',
		path: '/companies',
		body: 'json',
		riskLevel: 'write',
		description: 'Add a company.',
	},
	'companies.get': {
		method: 'GET',
		path: '/companies/{companyId}',
		riskLevel: 'read',
		description: 'Get one company with contact details and number of projects.',
	},
	'companies.update': {
		method: 'PUT',
		path: '/companies/{companyId}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change the name, description or industry of a company. What you leave out stays. null clears a value.',
	},
	'companies.delete': {
		method: 'POST',
		path: '/companies/{companyId}/delete',
		body: 'json',
		empty: true,
		whole: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a company. projects says what happens to its projects and their tasks and time.',
	},
	'companies.listContacts': {
		method: 'GET',
		path: '/companies/{companyId}/contactinfo',
		query: ['page', 'pageSize', 'filterby', 'orderby'],
		riskLevel: 'read',
		description:
			'List the contact details of a company: phone numbers, email addresses, postal addresses and websites.',
	},
	'companies.addContact': {
		method: 'POST',
		path: '/companies/{companyId}/contactinfo',
		body: 'json',
		riskLevel: 'write',
		description: 'Add a contact detail to a company.',
	},
	'companies.updateContact': {
		method: 'PUT',
		path: '/companies/{companyId}/contactinfo/{contactInfoId}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change a contact detail of a company. Its type stays, and so does what you leave out.',
	},
	'companies.deleteContact': {
		method: 'DELETE',
		path: '/companies/{companyId}/contactinfo/{contactInfoId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a contact detail of a company.',
	},
	'search.all': {
		method: 'GET',
		path: '/search',
		query: ['searchTerm', 'searchTypes', 'top', 'includeClosedAndStuck'],
		comma: ['searchTypes'],
		riskLevel: 'read',
		description:
			'Search the workspace by words: tasks, projects, people, companies, comments, time entries, files, documents and more. The best results of all kinds are in top.',
	},
} as const satisfies Record<string, Route>;
