import type { Route } from '../transport';

// https://redash.io/help/user-guide/integrations-and-api/api
export const routes = {
	'account.get': {
		method: 'GET',
		path: '/api/session',
		riskLevel: 'read',
		description:
			'Shows the user the key belongs to, with groups and rights, and the version of Redash.',
	},
	'server.getStatus': {
		method: 'GET',
		path: '/status.json',
		riskLevel: 'read',
		description:
			'Shows how many queries, results, dashboards and widgets there are, how many runs wait in each queue, and when the schedules were last looked at. Only for administrators.',
	},
	'activity.list': {
		method: 'GET',
		path: '/api/events',
		riskLevel: 'read',
		description:
			'Lists what people did in Redash, newest first: runs with their text, views, changes and sign-ins. Only for administrators.',
	},
	'queries.list': {
		method: 'GET',
		path: '/api/queries',
		riskLevel: 'read',
		description:
			'Lists or searches queries, without their text. A search looks at name, description and text.',
	},
	'queries.create': {
		method: 'POST',
		path: '/api/queries',
		body: 'json',
		whole: true,
		riskLevel: 'write',
		description:
			'Saves a new query as a draft, without running it. queries.run runs it.',
	},
	'queries.get': {
		method: 'GET',
		path: '/api/queries/{queryId}',
		riskLevel: 'read',
		description:
			'Shows a query: text, parameters, schedule, visualizations and who made it.',
	},
	'queries.update': {
		method: 'POST',
		path: '/api/queries/{queryId}',
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		description:
			'Changes a query. What is left out stays. A new text or data source counts at once for its schedule, its alerts and every dashboard that shows it, also public ones. Redash keeps no older text to go back to.',
	},
	'queries.setSchedule': {
		method: 'POST',
		path: '/api/queries/{queryId}',
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		description:
			'Has Redash run a query again and again, from now on. Each run does what the text saved at that time says: a later queries.update, or a change by somebody in Redash, changes what runs. It puts load on the database and checks the alerts of the query. A query that never ran starts within a minute. Redash 10 never starts one without a saved result, so that is refused.',
	},
	'queries.stopSchedule': {
		method: 'POST',
		path: '/api/queries/{queryId}',
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		description:
			'Takes the schedule off a query, so it only runs when somebody asks. Its alerts are then only checked after such a run.',
	},
	'queries.restore': {
		method: 'POST',
		path: '/api/queries/{queryId}',
		body: 'json',
		whole: true,
		riskLevel: 'write',
		description:
			'Takes a query out of the archive. Its alert, its schedule and its places on dashboards do not come back.',
	},
	'queries.archive': {
		method: 'DELETE',
		path: '/api/queries/{queryId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Archives a query. Its alert is deleted, its visualizations disappear from every dashboard and its schedule ends, for good. queries.restore only brings back the query itself. Redash cannot do this while the query has two or more alerts.',
	},
	'queries.fork': {
		method: 'POST',
		path: '/api/queries/{queryId}/fork',
		body: 'json',
		whole: true,
		riskLevel: 'write',
		description:
			'Copies a query with its visualizations into a new draft of the user the key belongs to. Schedule and alerts are not copied.',
	},
	'queries.run': {
		method: 'POST',
		path: '/api/queries/{queryId}/results',
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Runs a saved query on its data source and gives the rows. Whatever its text says is done, also changing or deleting data: read it with queries.get first and give it in query, so that whoever approves the run can see it. This text is sent along and runs. In three cases Redash takes the saved one, and the answer says when that was changed at the same moment: for a user who may only view the data source, for a parameter of type text-pattern, and for a dropdown whose choices cannot be read. A run with the saved values gives the result dashboards show and alerts are checked with. To read the last result without a run, use queries.getResult.',
	},
	'queries.getResult': {
		method: 'GET',
		path: '/api/queries/{queryId}/results.json',
		riskLevel: 'read',
		description:
			'Gives the rows of the last saved result of a query, without running it. retrieved_at says how old they are. For a query with parameters it is the last run with their saved values, and Redash 10 keeps none of these.',
	},
	'queries.listTags': {
		method: 'GET',
		path: '/api/queries/tags',
		riskLevel: 'read',
		description: 'Lists the tags of queries and how often each is used.',
	},
	'queries.favorite': {
		method: 'POST',
		path: '/api/queries/{queryId}/favorite',
		body: 'json',
		whole: true,
		empty: true,
		riskLevel: 'write',
		description: 'Marks a query as a favorite of the user the key belongs to.',
	},
	'queries.unfavorite': {
		method: 'DELETE',
		path: '/api/queries/{queryId}/favorite',
		empty: true,
		riskLevel: 'write',
		description:
			'Takes a query off the favorites of the user the key belongs to.',
	},
	'sql.run': {
		method: 'POST',
		path: '/api/query_results',
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Runs a text on a data source without saving it as a query, and gives the rows. It runs with the rights Redash has in that database: Redash does not stop a text that changes or deletes data, and there is no undo. For a data source of the kind URL or JSON, the server of Redash calls the address in the text, and for Python or Script it runs code there.',
	},
	'jobs.get': {
		method: 'GET',
		path: '/api/jobs/{jobId}',
		riskLevel: 'read',
		description:
			'Shows how a run is going, and gives the rows when it is done. Redash forgets a run after some hours.',
	},
	'jobs.cancel': {
		method: 'DELETE',
		path: '/api/jobs/{jobId}',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Stops a run that waits or is under way. When somebody else started the same text at that time, they share the run and it stops for them too.',
	},
	'results.get': {
		method: 'GET',
		path: '/api/query_results/{resultId}.json',
		riskLevel: 'read',
		description:
			'Gives rows of a saved result, for example the next ones of a long one. Results no query needs are deleted after some days.',
	},
	'visualizations.create': {
		method: 'POST',
		path: '/api/visualizations',
		body: 'json',
		whole: true,
		riskLevel: 'write',
		description:
			'Adds a chart, counter or other view of the result to a query. widgets.add puts it on a dashboard.',
	},
	'visualizations.update': {
		method: 'POST',
		path: '/api/visualizations/{visualizationId}',
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		description:
			'Changes a visualization on every dashboard that shows it, also public ones. What is left out stays.',
	},
	'visualizations.delete': {
		method: 'DELETE',
		path: '/api/visualizations/{visualizationId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a visualization for good. It disappears from every dashboard.',
	},
	'dashboards.list': {
		method: 'GET',
		path: '/api/dashboards',
		riskLevel: 'read',
		description: 'Lists or searches dashboards by name.',
	},
	'dashboards.create': {
		method: 'POST',
		path: '/api/dashboards',
		body: 'json',
		whole: true,
		riskLevel: 'write',
		description: 'Makes an empty dashboard as a draft.',
	},
	'dashboards.get': {
		method: 'GET',
		path: '/api/dashboards/{dashboardId}',
		riskLevel: 'read',
		description:
			'Shows a dashboard with its widgets and where they are, on a page 12 wide. public says whether anybody can open it with a link. Rows come from queries.getResult.',
	},
	'dashboards.update': {
		method: 'POST',
		path: '/api/dashboards/{dashboardId}',
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		description:
			'Changes the name, tags or state of a dashboard. What is left out stays.',
	},
	'dashboards.restore': {
		method: 'POST',
		path: '/api/dashboards/{dashboardId}',
		body: 'json',
		whole: true,
		riskLevel: 'write',
		description: 'Takes a dashboard out of the archive.',
	},
	'dashboards.archive': {
		method: 'DELETE',
		path: '/api/dashboards/{dashboardId}',
		riskLevel: 'destructive',
		description:
			'Archives a dashboard, so that it is gone from the lists. dashboards.restore brings it back. A public link still works after this, which public in the answer shows: dashboards.unshare ends it.',
	},
	'dashboards.fork': {
		method: 'POST',
		path: '/api/dashboards/{dashboardId}/fork',
		body: 'json',
		whole: true,
		riskLevel: 'write',
		description:
			'Copies a dashboard with its widgets into a new draft of the user the key belongs to. The copy shows the same queries, so a dashboard with one this user may not see is refused. Redash 10 cannot do this.',
	},
	'dashboards.share': {
		method: 'POST',
		path: '/api/dashboards/{dashboardId}/share',
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		description:
			'Makes a public link to a dashboard. Anybody who has it sees all results on the dashboard and can have its queries run again, without signing in. When there is a link already, that one comes back. Before Redash 26.9 the link also gives away the text and the keys of its queries, and those keys work on after dashboards.unshare.',
	},
	'dashboards.unshare': {
		method: 'DELETE',
		path: '/api/dashboards/{dashboardId}/share',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Ends every public link to a dashboard for good. A new one gets another address.',
	},
	'dashboards.listTags': {
		method: 'GET',
		path: '/api/dashboards/tags',
		riskLevel: 'read',
		description: 'Lists the tags of dashboards and how often each is used.',
	},
	'dashboards.favorite': {
		method: 'POST',
		path: '/api/dashboards/{dashboardId}/favorite',
		body: 'json',
		whole: true,
		empty: true,
		riskLevel: 'write',
		description:
			'Marks a dashboard as a favorite of the user the key belongs to.',
	},
	'dashboards.unfavorite': {
		method: 'DELETE',
		path: '/api/dashboards/{dashboardId}/favorite',
		empty: true,
		riskLevel: 'write',
		description:
			'Takes a dashboard off the favorites of the user the key belongs to.',
	},
	'widgets.add': {
		method: 'POST',
		path: '/api/widgets',
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		description:
			'Puts a visualization or a text on a dashboard. Everybody who can open the dashboard sees it at once, with a public link anybody. Without column and row it goes to the first free place.',
	},
	'widgets.update': {
		method: 'POST',
		path: '/api/widgets/{widgetId}',
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		description:
			'Moves or resizes a widget, or changes its text. What is left out stays. Widgets it would cover move down when somebody opens the dashboard.',
	},
	'widgets.remove': {
		method: 'DELETE',
		path: '/api/widgets/{widgetId}',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Takes a widget off a dashboard. A text is lost, a visualization stays with its query.',
	},
	'alerts.list': {
		method: 'GET',
		path: '/api/alerts',
		riskLevel: 'read',
		description:
			'Lists the alerts on queries of the data sources this user has a group for.',
	},
	'alerts.create': {
		method: 'POST',
		path: '/api/alerts',
		body: 'json',
		whole: true,
		riskLevel: 'write',
		description:
			'Makes an alert that watches one value in the result of a query. It is checked each time the query runs, so the query needs a schedule: queries.setSchedule. Nobody gets a message before alerts.subscribe.',
	},
	'alerts.get': {
		method: 'GET',
		path: '/api/alerts/{alertId}',
		riskLevel: 'read',
		description:
			'Shows an alert: what it watches, its state and the text it sends.',
	},
	'alerts.update': {
		method: 'POST',
		path: '/api/alerts/{alertId}',
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		description: 'Changes an alert. What is left out stays.',
	},
	'alerts.delete': {
		method: 'DELETE',
		path: '/api/alerts/{alertId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes an alert with its subscriptions for good.',
	},
	'alerts.mute': {
		method: 'POST',
		path: '/api/alerts/{alertId}/mute',
		body: 'json',
		whole: true,
		empty: true,
		riskLevel: 'destructive',
		description:
			'Keeps an alert from sending messages until alerts.unmute. It is still checked.',
	},
	'alerts.unmute': {
		method: 'DELETE',
		path: '/api/alerts/{alertId}/mute',
		empty: true,
		riskLevel: 'destructive',
		description: 'Lets a muted alert send messages again.',
	},
	'alerts.listSubscribers': {
		method: 'GET',
		path: '/api/alerts/{alertId}/subscriptions',
		riskLevel: 'read',
		description:
			'Lists who or what gets the messages of an alert: a user by email, or a destination such as a Slack channel.',
	},
	'alerts.subscribe': {
		method: 'POST',
		path: '/api/alerts/{alertId}/subscriptions',
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		description:
			'Sends the messages of an alert to a destination from now on, or by email to the user the key belongs to. When that is so already, nothing changes.',
	},
	'alerts.unsubscribe': {
		method: 'DELETE',
		path: '/api/alerts/{alertId}/subscriptions/{subscriptionId}',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Ends one subscription of an alert, so that this user or destination gets no more messages.',
	},
	'destinations.list': {
		method: 'GET',
		path: '/api/destinations',
		riskLevel: 'read',
		description:
			'Lists the places alerts can send to, such as Slack channels and webhooks. Their addresses and keys are left out.',
	},
	'dataSources.list': {
		method: 'GET',
		path: '/api/data_sources',
		riskLevel: 'read',
		description:
			'Lists the databases and services Redash can query for this user.',
	},
	'dataSources.get': {
		method: 'GET',
		path: '/api/data_sources/{dataSourceId}',
		riskLevel: 'read',
		description:
			'Shows a data source: kind, language, whether it is paused, and for administrators its host and the groups that may use it. Passwords and keys are left out, and so is a host or database with more than a name in it.',
	},
	'dataSources.getSchema': {
		method: 'GET',
		path: '/api/data_sources/{dataSourceId}/schema',
		riskLevel: 'read',
		description:
			'Lists the tables of a data source with their columns, as Redash last read them.',
	},
	'dataSources.test': {
		method: 'POST',
		path: '/api/data_sources/{dataSourceId}/test',
		body: 'json',
		whole: true,
		mixed: true,
		riskLevel: 'read',
		description:
			'Checks whether Redash can reach a data source, with a small query that changes nothing. Only for administrators.',
	},
	'dataSources.pause': {
		method: 'POST',
		path: '/api/data_sources/{dataSourceId}/pause',
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		description:
			'Stops all new runs on a data source for everybody, also the ones on a schedule, until dataSources.resume. Only for administrators.',
	},
	'dataSources.resume': {
		method: 'DELETE',
		path: '/api/data_sources/{dataSourceId}/pause',
		riskLevel: 'destructive',
		description:
			'Lets queries run on a paused data source again. Scheduled queries that came due in the meantime run at once, and their alerts can send messages. Only for administrators.',
	},
	'groups.list': {
		method: 'GET',
		path: '/api/groups',
		riskLevel: 'read',
		description:
			'Lists the groups with their rights. Administrators see all, others their own.',
	},
	'groups.create': {
		method: 'POST',
		path: '/api/groups',
		body: 'json',
		whole: true,
		riskLevel: 'write',
		description:
			'Makes an empty group without data sources. Only for administrators.',
	},
	'groups.rename': {
		method: 'POST',
		path: '/api/groups/{groupId}',
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		description:
			'Renames a group. The groups admin and default cannot be renamed. Only for administrators.',
	},
	'groups.delete': {
		method: 'DELETE',
		path: '/api/groups/{groupId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a group for good. Its members lose the data sources they only had through it. Only for administrators.',
	},
	'groups.listMembers': {
		method: 'GET',
		path: '/api/groups/{groupId}/members',
		riskLevel: 'read',
		description: 'Lists the users in a group.',
	},
	'groups.addMember': {
		method: 'POST',
		path: '/api/groups/{groupId}/members',
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		description:
			'Puts a user in a group, which opens its data sources to them at once. In the group admin they can do everything in Redash. Only for administrators.',
	},
	'groups.removeMember': {
		method: 'DELETE',
		path: '/api/groups/{groupId}/members/{userId}',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Takes a user out of a group. They lose the data sources they only had through it. The user the key belongs to stays in the group admin. Only for administrators.',
	},
	'groups.listDataSources': {
		method: 'GET',
		path: '/api/groups/{groupId}/data_sources',
		riskLevel: 'read',
		description:
			'Lists the data sources a group can use. view_only means its members see results and run saved queries, but cannot write any. Only for administrators.',
	},
	'groups.setAccess': {
		method: 'POST',
		path: '/api/groups/{groupId}/data_sources',
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		description:
			'Decides what a group can do with a data source, at once for all its members. Only for administrators.',
	},
	'groups.removeAccess': {
		method: 'DELETE',
		path: '/api/groups/{groupId}/data_sources/{dataSourceId}',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Takes a data source away from a group. Its members no longer see queries and results of it, unless another group has it. Only for administrators.',
	},
	'users.list': {
		method: 'GET',
		path: '/api/users',
		riskLevel: 'read',
		description: 'Lists or searches the users with their groups.',
	},
	'users.invite': {
		method: 'POST',
		path: '/api/users',
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		description:
			'Adds a user to the group default and emails them a link to sign in. emailed says whether Redash could send it. If not, an administrator finds the link on the page of the user in Redash. Only for administrators.',
	},
	'users.get': {
		method: 'GET',
		path: '/api/users/{userId}',
		riskLevel: 'read',
		description: 'Shows a user.',
	},
	'users.deletePending': {
		method: 'DELETE',
		path: '/api/users/{userId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a user who was invited and never signed in. Their link stops working. Only for administrators.',
	},
	'users.resendInvite': {
		method: 'POST',
		path: '/api/users/{userId}/invite',
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		description:
			'Emails the invitation again to a user who has not used it. Only for administrators.',
	},
	'users.sendPasswordReset': {
		method: 'POST',
		path: '/api/users/{userId}/reset_password',
		body: 'json',
		whole: true,
		empty: true,
		riskLevel: 'destructive',
		description:
			'Emails a user a link to choose a new password. The old one works until then. Only for administrators.',
	},
	'users.disable': {
		method: 'POST',
		path: '/api/users/{userId}/disable',
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		description:
			'Locks a user out of Redash. Their queries, dashboards, schedules and alerts stay and go on. Only for administrators.',
	},
	'users.enable': {
		method: 'DELETE',
		path: '/api/users/{userId}/disable',
		riskLevel: 'destructive',
		description:
			'Lets a disabled user into Redash again, with the groups they had. Only for administrators.',
	},
	'snippets.list': {
		method: 'GET',
		path: '/api/query_snippets',
		riskLevel: 'read',
		description:
			'Lists the snippets: pieces of query text everybody can put in by typing a word.',
	},
	'snippets.create': {
		method: 'POST',
		path: '/api/query_snippets',
		body: 'json',
		whole: true,
		riskLevel: 'write',
		description: 'Adds a snippet for everybody.',
	},
	'snippets.update': {
		method: 'POST',
		path: '/api/query_snippets/{snippetId}',
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		description:
			'Changes a snippet. What is left out stays. Queries it was used in do not change.',
	},
	'snippets.delete': {
		method: 'DELETE',
		path: '/api/query_snippets/{snippetId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a snippet for everybody, for good. Queries it was used in stay.',
	},
} as const satisfies Record<string, Route>;
