import type { Route } from '../transport';

// https://api.public.ninety.io/v1/swagger
export const routes = {
	'issues.list': {
		method: 'POST',
		path: '/v1/issues/query',
		body: 'json',
		riskLevel: 'read',
		description:
			'List Issues, or find them by team, kind or text. pageIndex counts from 0.',
	},
	'issues.listCompany': {
		method: 'GET',
		path: '/v1/issues/company',
		query: [
			'limit',
			'nextToken',
			'completed',
			'archived',
			'deleted',
			'searchText',
			'title',
			'sortBy',
			'sortOrder',
		],
		riskLevel: 'read',
		description:
			'List the open Issues of the whole company. Owners and Admins only.',
	},
	'issues.listPriorities': {
		method: 'GET',
		path: '/v1/issues/priorities',
		riskLevel: 'read',
		description:
			'Get the names the company uses for the priorities of Issues. null means that it uses the numbers 1 to 5.',
	},
	'issues.get': {
		method: 'GET',
		path: '/v1/issues/{issueId}',
		riskLevel: 'read',
		description: 'Get one Issue with its comments.',
	},
	'issues.update': {
		method: 'PATCH',
		path: '/v1/issues/{issueId}',
		body: 'json',
		riskLevel: 'write',
		description:
			'Change or solve an Issue. What you leave out stays. completed marks it as solved. issues.moveToTeam moves it.',
	},
	'issues.moveToTeam': {
		method: 'PATCH',
		path: '/v1/issues/{issueId}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Move an Issue to another team. That team then sees it, and people who are only in the old one may not see it any more.',
	},
	'issues.delete': {
		method: 'DELETE',
		path: '/v1/issues/{issueId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an Issue. The API reference calls this permanent. The help center says it stays in the Trash of the team for 90 days. To close an Issue, set completed with issues.update.',
	},
	'issues.create': {
		method: 'POST',
		path: '/v1/issues',
		body: 'json',
		shows: { userId: 'userId' },
		riskLevel: 'write',
		description:
			'Add an Issue to a team. It is yours unless userId names somebody else.',
	},
	'issues.addComment': {
		method: 'POST',
		path: '/v1/issues/{issueId}/comments',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Comment on an Issue. It is posted under your name and notifies everyone who follows the item. Nobody can edit or delete it afterwards, so agree the words first.',
	},
	'issues.link': {
		method: 'POST',
		path: '/v1/issues/{issueId}/links',
		body: 'json',
		riskLevel: 'write',
		description:
			'Link an Issue to a To-Do, Rock or milestone. A link that is there already is refused.',
	},
	'issues.unlink': {
		method: 'DELETE',
		path: '/v1/issues/{issueId}/links/{linkedItemId}',
		empty: true,
		riskLevel: 'write',
		description:
			'Remove the link between an Issue and another item. Both items stay.',
	},
	'todos.create': {
		method: 'POST',
		path: '/v1/todos',
		body: 'json',
		shows: { userId: 'userId' },
		riskLevel: 'write',
		description:
			'Add a To-Do. Without teamId it is private to its owner. It is yours unless userId names somebody else, and that person can get a notification.',
	},
	'todos.list': {
		method: 'POST',
		path: '/v1/todos/query/paged',
		body: 'json',
		riskLevel: 'read',
		description:
			'List To-Dos with the total. Without teamId and userIds you get your own, and only those on a team: isPersonal true gives your private ones. page counts from 1. Give sort when you read more than one page.',
	},
	'todos.listCompany': {
		method: 'GET',
		path: '/v1/todos/company',
		query: [
			'limit',
			'nextToken',
			'completed',
			'archived',
			'deleted',
			'searchText',
			'title',
			'sortBy',
			'sortOrder',
		],
		riskLevel: 'read',
		description:
			'List the To-Dos of the whole company, without private ones. Owners and Admins only.',
	},
	'todos.get': {
		method: 'GET',
		path: '/v1/todos/{id}',
		riskLevel: 'read',
		description: 'Get one To-Do with its comments.',
	},
	'todos.update': {
		method: 'PATCH',
		path: '/v1/todos/{id}',
		body: 'json',
		riskLevel: 'write',
		description:
			'Change, complete or archive a To-Do. What you leave out stays. todos.assign hands it to somebody else, and todos.moveToTeam puts it on a team.',
	},
	'todos.assign': {
		method: 'PATCH',
		path: '/v1/todos/{id}',
		body: 'json',
		shows: { userId: 'userId' },
		riskLevel: 'destructive',
		description:
			'Hand a To-Do to somebody else, who can get a notification. A private one can then be read by that person, and no longer by you, so you cannot look at it to check: ask them when the answer is unclear.',
	},
	'todos.moveToTeam': {
		method: 'PATCH',
		path: '/v1/todos/{id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Move a To-Do to a team. Everyone in that team then sees it, also when it was private to its owner before.',
	},
	'todos.delete': {
		method: 'DELETE',
		path: '/v1/todos/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a To-Do. A private one is gone for good. One on a team stays in the Trash for 90 days, by the help center. It no longer counts in the completion rate. To keep it, set archived with todos.update.',
	},
	'todos.addComment': {
		method: 'POST',
		path: '/v1/todos/{id}/comments',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Comment on a To-Do. It is posted under your name and notifies everyone who follows the item. Nobody can edit or delete it afterwards, so agree the words first.',
	},
	'todos.link': {
		method: 'POST',
		path: '/v1/todos/{todoId}/links',
		body: 'json',
		riskLevel: 'write',
		description:
			'Link a To-Do to a Rock, Issue or milestone. A link that is there already is refused.',
	},
	'todos.unlink': {
		method: 'DELETE',
		path: '/v1/todos/{todoId}/links/{linkedItemId}',
		empty: true,
		riskLevel: 'write',
		description:
			'Remove the link between a To-Do and another item. Both items stay.',
	},
	'teams.list': {
		method: 'GET',
		path: '/v1/teams',
		riskLevel: 'read',
		description: 'List the teams you are on.',
	},
	'teams.listAvailable': {
		method: 'GET',
		path: '/v1/teams/available',
		riskLevel: 'read',
		description:
			'List the teams you can create work for or read, with whether you are a member.',
	},
	'scores.getScorecard': {
		method: 'GET',
		path: '/v1/scorecard/team-scorecard',
		query: ['teamId', 'periodInterval', 'window', 'date'],
		riskLevel: 'read',
		description:
			'Read the Scorecard of a team: its KPIs with their scores for the last 13 periods, or for the one with date in it. Match the label of a period, not its dates.',
	},
	'scores.get': {
		method: 'GET',
		path: '/v1/scorecard/kpis/{kpiId}/score',
		query: ['date'],
		riskLevel: 'read',
		description:
			'Get the score of one KPI for the period with date in it. value null means that nobody entered one yet.',
	},
	'kpis.listGroups': {
		method: 'GET',
		path: '/v1/scorecard/kpi-groups/company',
		query: ['limit', 'nextToken'],
		riskLevel: 'read',
		description:
			'List the KPI groups of all Scorecards with the ids of their KPIs. Owners and Admins only.',
	},
	'kpis.listCompany': {
		method: 'GET',
		path: '/v1/scorecard/kpis/company',
		query: ['limit', 'nextToken', 'scoresFrom', 'scoresTo'],
		riskLevel: 'read',
		description:
			'List the active KPIs of the whole company with their scores of up to 366 days, confidential ones too. Owners and Admins only.',
	},
	'kpis.list': {
		method: 'POST',
		path: '/v1/scorecard/kpis/query',
		body: 'json',
		riskLevel: 'read',
		description:
			'List KPIs with goal, owner and period, or find them by team, owner or text. Scores are not in it.',
	},
	'scores.update': {
		method: 'PATCH',
		path: '/v1/scorecard/kpis/{kpiId}/scores/{periodStartDate}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Replace the score, note or goal of a KPI for one period. The earlier value is not kept, so read scores.get first, and give the periodStartDate from there: another day can land in the period beside it. What you leave out stays, and null clears it. The goal counts for this period only.',
	},
	'scores.delete': {
		method: 'DELETE',
		path: '/v1/scorecard/kpis/{kpiId}/scores/{periodStartDate}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete the score of a KPI for one period, for good. Take periodStartDate from scores.get: another day can delete the score of the period beside it.',
	},
	'scores.enterMany': {
		method: 'POST',
		path: '/v1/scorecard/scores/batch',
		body: 'json',
		rows: { list: 'results', done: 'written' },
		riskLevel: 'destructive',
		description:
			'Enter up to 100 scores in one call. Each one replaces the score and note there are for its period, and the earlier values are not kept. Take each periodStartDate from scores.get, because a day at the edge of a period can land in the one beside it. They succeed or fail one by one: read summary.failed and the error of each result, and send only the failed ones again.',
	},
	'scores.create': {
		method: 'POST',
		path: '/v1/scorecard/kpis/{kpiId}/scores',
		body: 'json',
		riskLevel: 'write',
		description:
			'Enter the score of a KPI for a period that has none. Give a day in the middle of the period: one at its edge can land in the period beside it. Ninety would overwrite a score that is there, so the plugin looks first and refuses. A score that somebody else enters in the same moment can still be lost. To replace one use scores.update. A calculated KPI takes no score.',
	},
	'scores.deleteNote': {
		method: 'DELETE',
		path: '/v1/scorecard/kpis/{kpiId}/notes/{periodStartDate}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete the note of a KPI for one period, for good. The score stays. Take periodStartDate from scores.get: another day can delete the note of the period beside it.',
	},
	'rocks.list': {
		method: 'POST',
		path: '/v1/rocks/query/paged',
		body: 'json',
		riskLevel: 'read',
		description:
			'List Rocks with the total, or find them by team, owner, status, level or text. pageIndex counts from 0. You get 10 unless you ask for more.',
	},
	'rocks.listCompany': {
		method: 'GET',
		path: '/v1/rocks/company',
		query: [
			'limit',
			'nextToken',
			'completed',
			'archived',
			'deleted',
			'searchText',
			'title',
			'sortBy',
			'sortOrder',
		],
		riskLevel: 'read',
		description: 'List the Rocks of the whole company. Owners and Admins only.',
	},
	'rocks.get': {
		method: 'GET',
		path: '/v1/rocks/{id}',
		riskLevel: 'read',
		description: 'Get one Rock.',
	},
	'rocks.update': {
		method: 'PATCH',
		path: '/v1/rocks/{id}',
		body: 'json',
		shows: { userId: 'userId' },
		riskLevel: 'write',
		description:
			'Change, complete or archive a Rock. What you leave out stays. The status DONE completes it. Another userId hands it to that person, who can get a notification.',
	},
	'rocks.moveToTeam': {
		method: 'PATCH',
		path: '/v1/rocks/{id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Make another team the owner of a Rock. That team then sees it, and people of the old one may not see it any more. rocks.setTeams adds other teams without moving it.',
	},
	'rocks.setTeams': {
		method: 'PATCH',
		path: '/v1/rocks/{id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Set which other teams can see a Rock. The list replaces the one there, so read rocks.get first. An empty list leaves only its own team.',
	},
	'rocks.delete': {
		method: 'DELETE',
		path: '/v1/rocks/{id}',
		riskLevel: 'destructive',
		description:
			'Delete a Rock with its milestones. It can be restored from the Trash in Ninety, but without the links to other items. To keep it, set archived with rocks.update.',
	},
	'rocks.listMilestones': {
		method: 'GET',
		path: '/v1/rocks/{id}/milestones',
		riskLevel: 'read',
		description: 'List the milestones of one Rock.',
	},
	'rocks.create': {
		method: 'POST',
		path: '/v1/rocks',
		body: 'json',
		riskLevel: 'write',
		description:
			'Add a Rock to a team. It is yours: rocks.update can hand it to somebody else afterwards. additionalTeamIds lets those teams see it too.',
	},
	'rocks.link': {
		method: 'POST',
		path: '/v1/rocks/{rockId}/links',
		body: 'json',
		riskLevel: 'write',
		description:
			'Link a Rock to a To-Do, Issue or milestone. A link that is there already is refused.',
	},
	'rocks.unlink': {
		method: 'DELETE',
		path: '/v1/rocks/{rockId}/links/{linkedItemId}',
		empty: true,
		riskLevel: 'write',
		description:
			'Remove the link between a Rock and another item. Both items stay.',
	},
	'milestones.listCompany': {
		method: 'GET',
		path: '/v1/milestones/company',
		query: [
			'limit',
			'nextToken',
			'completed',
			'archived',
			'deleted',
			'searchText',
			'title',
			'sortBy',
			'sortOrder',
		],
		riskLevel: 'read',
		description:
			'List the milestones of the whole company. Owners and Admins only.',
	},
	'milestones.get': {
		method: 'GET',
		path: '/v1/milestones/{id}',
		riskLevel: 'read',
		description: 'Get one milestone.',
	},
	'milestones.update': {
		method: 'PATCH',
		path: '/v1/milestones/{id}',
		body: 'json',
		shows: { ownedByUserId: 'ownedByUserId' },
		riskLevel: 'write',
		description:
			'Change or complete a milestone. What you leave out stays. followers replaces the list of people who are told about it, and an empty list removes them all: read milestones.get first and send everybody who stays. There is no call that deletes a milestone.',
	},
	'milestones.create': {
		method: 'POST',
		path: '/v1/milestones',
		body: 'json',
		riskLevel: 'write',
		description: 'Add a milestone to a Rock. It is yours.',
	},
	'users.list': {
		method: 'GET',
		path: '/v1/users',
		query: ['includeInactive', 'email'],
		riskLevel: 'read',
		description:
			'List the people of the company with role and teams, or look one up by email.',
	},
	'users.listForTeam': {
		method: 'GET',
		path: '/v1/users/team/{teamId}',
		query: ['includeInactive'],
		riskLevel: 'read',
		description: 'List the people of one team.',
	},
	'users.get': {
		method: 'GET',
		path: '/v1/users/{id}',
		riskLevel: 'read',
		description: 'Get one person.',
	},
	'meetings.getNext': {
		method: 'GET',
		path: '/v1/meetings/next',
		query: ['teamId'],
		riskLevel: 'read',
		description:
			'Get the next meeting of a team with its agenda and attendees. "No such record" means that nothing is planned for about a month.',
	},
	'meetings.list': {
		method: 'GET',
		path: '/v1/meetings',
		query: ['teamId', 'meetingType', 'pageIndex', 'pageSize'],
		riskLevel: 'read',
		description:
			'List the past meetings of a team, one kind at a time, the newest first, with ratings and length. Left out, the kind is the Weekly Meeting (level10).',
	},
	'meetings.listCompany': {
		method: 'GET',
		path: '/v1/meetings/company',
		query: ['meetingType', 'pageIndex', 'pageSize'],
		riskLevel: 'read',
		description:
			'List the past meetings of all teams, one kind at a time. Owners and Admins only.',
	},
	'meetings.get': {
		method: 'GET',
		path: '/v1/meetings/{meetingId}',
		riskLevel: 'read',
		description:
			'Get one past meeting with its notes and the Issues, To-Dos, Rocks and Headlines it worked on.',
	},
	'teams.getVision': {
		method: 'GET',
		path: '/v1/teams/{teamId}/vto',
		riskLevel: 'read',
		description:
			'Read the Vision (V/TO) of a team beside that of the leadership team: Core Values, Core Focus, 1-year and 3-year goals. Parts that were not shared come back empty.',
	},
	'orgChart.get': {
		method: 'GET',
		path: '/v1/accountability-chart',
		query: ['seatIds'],
		riskLevel: 'read',
		description:
			'Read the Org Chart (Accountability Chart) of the company: every seat, what it is accountable for and who holds it.',
	},
	'orgChart.listSeats': {
		method: 'GET',
		path: '/v1/seats/company',
		query: ['chartId', 'pageIndex', 'pageSize'],
		riskLevel: 'read',
		description:
			'List the seats of all charts, personal and shared ones too, without their holders. Owners and Admins only.',
	},
	'orgChart.listHolders': {
		method: 'GET',
		path: '/v1/seats/company/holders',
		query: ['chartId', 'pageIndex', 'pageSize'],
		riskLevel: 'read',
		description:
			'List who holds which seat on all charts. A seat that is missing here is vacant. Owners and Admins only.',
	},
	'headlines.list': {
		method: 'GET',
		path: '/v1/headlines',
		query: [
			'teamId',
			'isCascadedMessage',
			'includeDiscussed',
			'archived',
			'searchText',
			'pageIndex',
			'pageSize',
		],
		riskLevel: 'read',
		description:
			'List the Headlines of one team. Discussed and archived ones, and Cascading Messages, come only when you ask for them.',
	},
	'headlines.create': {
		method: 'POST',
		path: '/v1/headlines',
		body: 'json',
		shows: { userId: 'userId' },
		riskLevel: 'destructive',
		description:
			'Post a Headline to a team, or with isCascadedMessage a Cascading Message. The team sees it at once, its followers are notified, and it comes up in the next meeting. There is no call that takes it back: in Ninety it can be deleted.',
	},
	'headlines.listCompany': {
		method: 'GET',
		path: '/v1/headlines/company',
		query: [
			'teamId',
			'isCascadedMessage',
			'includeDiscussed',
			'archived',
			'searchText',
			'sortBy',
			'sortOrder',
			'pageIndex',
			'pageSize',
		],
		riskLevel: 'read',
		description: 'List the Headlines of all teams. Owners and Admins only.',
	},
	'reviews.listCompany': {
		method: 'GET',
		path: '/v1/conversations/company',
		query: [
			'type',
			'userId',
			'completed',
			'archived',
			'searchText',
			'sortBy',
			'sortOrder',
			'pageIndex',
			'pageSize',
		],
		riskLevel: 'read',
		description:
			'List the Quarterly or Annual Reviews of the company: who reviews whom, when they are due and how far they are. What people wrote is never in it. Owners and Admins only. The plan has to include Quarterly Reviews.',
	},
} as const satisfies Record<string, Route>;
